import { createHmac, randomUUID, timingSafeEqual } from 'node:crypto'
import { courseCatalog } from '../shared/course-catalog.js'
import { COMBO_COURSE_COUNT, COMBO_PRICE_CENTS, COURSE_PRICE_CENTS, getCoursePrice } from '../shared/course-pricing.js'

const mercadoPagoApi = 'https://api.mercadopago.com'
const checkoutLifetimeMs = 60 * 60 * 1000
const providerTimeoutMs = 8_000
const checkoutClaimMs = 20_000
const activeCourses = new Map(courseCatalog
  .filter(course => course.id && course.folder && course.moduleTitles?.length)
  .map(course => [course.id, course]))
const paymentStatuses = new Map([
  ['approved', 'approved'],
  ['authorized', 'pending'],
  ['pending', 'pending'],
  ['in_process', 'pending'],
  ['in_mediation', 'held'],
  ['rejected', 'rejected'],
  ['cancelled', 'rejected'],
  ['refunded', 'refunded'],
  ['charged_back', 'charged_back'],
])
const statusPriority = new Map([
  ['pending', 0],
  ['rejected', 1],
  ['approved', 2],
  ['held', 3],
  ['refunded', 4],
  ['charged_back', 5],
])

function paymentError(statusCode, message) {
  return Object.assign(new Error(message), { statusCode })
}

function httpsOrigin(value) {
  try {
    const url = new URL(value)
    if (url.protocol === 'https:' && !url.username && !url.password && !url.search
      && !url.hash && url.pathname === '/') return url.origin
  } catch {
    return ''
  }
  return ''
}

function numericId(value) {
  if (typeof value === 'number' && !Number.isSafeInteger(value)) return null
  if (typeof value !== 'string' && typeof value !== 'number') return null
  const id = String(value)
  return /^[1-9]\d{0,29}$/.test(id) ? id : null
}

function asCents(value) {
  if (typeof value !== 'number' && typeof value !== 'string') return null
  const decimal = /^(\d+)(?:\.(\d{1,2}))?$/.exec(String(value))
  if (!decimal) return null
  const cents = Number(decimal[1]) * 100 + Number((decimal[2] || '').padEnd(2, '0'))
  return Number.isSafeInteger(cents) ? cents : null
}

function checkoutAddress(value) {
  try {
    const url = new URL(value)
    const hosts = ['www.mercadopago.com.br', 'mercadopago.com.br', 'www.mercadopago.com', 'mercadopago.com']
    if (url.protocol === 'https:' && hosts.includes(url.host) && !url.username && !url.password) return url.href
  } catch {
    return null
  }
  return null
}

function signedPaymentId(url, headers, secret) {
  const ids = url.searchParams.getAll('data.id')
  const id = ids.length === 1 ? numericId(ids[0]) : null
  const requestId = headers['x-request-id']
  const signature = headers['x-signature']
  if (!id || typeof requestId !== 'string' || !/^[\w.-]{1,150}$/.test(requestId)
    || typeof signature !== 'string' || signature.length > 256) return null

  const values = new URLSearchParams(signature.replaceAll(',', '&').replace(/\s/g, ''))
  const timestamp = values.get('ts')
  const hash = values.get('v1')
  if (values.getAll('ts').length !== 1 || values.getAll('v1').length !== 1
    || !/^\d{10}(?:\d{3})?$/.test(timestamp || '') || !/^[a-f\d]{64}$/i.test(hash || '')) return null

  const manifest = `id:${id};request-id:${requestId};ts:${timestamp};`
  const expected = createHmac('sha256', secret).update(manifest).digest()
  return timingSafeEqual(Buffer.from(hash, 'hex'), expected) ? id : null
}

export function createPayments({ database, isProduction, env = process.env, request = fetch }) {
  const configuredMode = env.EDIVA_PAYMENTS_MODE?.trim()
  const mode = configuredMode === 'test' ? 'test' : 'production'
  const publicOrigin = httpsOrigin(env.EDIVA_PUBLIC_APP_URL?.trim() || env.RENDER_EXTERNAL_URL?.trim())
  const accessToken = env.EDIVA_MP_ACCESS_TOKEN?.trim()
  const webhookSecret = env.EDIVA_MP_WEBHOOK_SECRET?.trim()
  const collectorId = numericId(env.EDIVA_MP_COLLECTOR_ID?.trim())
  const modeEnabled = configuredMode === 'test' || (isProduction && configuredMode === 'production')
  const checkoutAvailable = Boolean(modeEnabled && publicOrigin && accessToken && webhookSecret && collectorId)
  const enforcementEnabled = Boolean(isProduction || checkoutAvailable)
  const config = Object.freeze({ checkoutAvailable, enforcementEnabled, testMode: mode === 'test' })

  database.exec(`
    CREATE TABLE IF NOT EXISTS checkout_orders (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      mode TEXT NOT NULL,
      amount_cents INTEGER NOT NULL,
      expires_at INTEGER NOT NULL,
      checkout_url TEXT,
      creation_claim_until INTEGER NOT NULL DEFAULT 0
    );
    CREATE INDEX IF NOT EXISTS checkout_orders_by_owner ON checkout_orders(user_id, mode);
    CREATE TABLE IF NOT EXISTS checkout_order_courses (
      order_id TEXT NOT NULL REFERENCES checkout_orders(id) ON DELETE CASCADE,
      course_id TEXT NOT NULL,
      PRIMARY KEY (order_id, course_id)
    );
    CREATE TABLE IF NOT EXISTS checkout_payments (
      id TEXT PRIMARY KEY,
      order_id TEXT NOT NULL REFERENCES checkout_orders(id) ON DELETE CASCADE,
      status TEXT NOT NULL,
      status_priority INTEGER NOT NULL,
      provider_updated_at INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS checkout_payments_by_order ON checkout_payments(order_id, status);
  `)
  const orders = {
    byId: database.prepare('SELECT * FROM checkout_orders WHERE id = ? AND mode = ?'),
    courseIds: database.prepare('SELECT course_id AS id FROM checkout_order_courses WHERE order_id = ? ORDER BY course_id').pluck(),
    activeByUser: database.prepare(`
      SELECT orders.*
      FROM checkout_orders AS orders
      WHERE user_id = ? AND mode = ?
        AND (expires_at > ? OR EXISTS (
          SELECT 1 FROM checkout_payments AS payments
          WHERE payments.order_id = orders.id AND payments.status IN ('pending', 'held')
        ))
      ORDER BY expires_at DESC
    `),
    insert: database.prepare('INSERT INTO checkout_orders (id, user_id, mode, amount_cents, expires_at) VALUES (?, ?, ?, ?, ?)'),
    addCourse: database.prepare('INSERT INTO checkout_order_courses (order_id, course_id) VALUES (?, ?)'),
    claim: database.prepare('UPDATE checkout_orders SET creation_claim_until = ? WHERE id = ? AND creation_claim_until <= ?'),
    release: database.prepare('UPDATE checkout_orders SET creation_claim_until = 0 WHERE id = ? AND creation_claim_until = ?'),
    setUrl: database.prepare('UPDATE checkout_orders SET checkout_url = ?, creation_claim_until = 0 WHERE id = ? AND creation_claim_until = ?'),
    hasAccess: database.prepare(`
      SELECT 1
      FROM checkout_orders AS orders
      JOIN checkout_order_courses AS courses ON courses.order_id = orders.id
      JOIN checkout_payments AS payments ON payments.order_id = orders.id
      WHERE orders.user_id = ? AND orders.mode = ? AND courses.course_id = ? AND payments.status = 'approved'
      LIMIT 1
    `),
    paymentStates: database.prepare(`
      SELECT status FROM checkout_payments WHERE order_id = ?
      ORDER BY provider_updated_at DESC, status_priority DESC
    `).pluck(),
    recordPayment: database.prepare(`
      INSERT INTO checkout_payments (id, order_id, status, status_priority, provider_updated_at)
      VALUES (?, ?, ?, ?, ?)
      ON CONFLICT (id) DO UPDATE SET status = excluded.status, status_priority = excluded.status_priority,
        provider_updated_at = excluded.provider_updated_at
      WHERE checkout_payments.order_id = excluded.order_id AND (
        excluded.provider_updated_at > checkout_payments.provider_updated_at OR (
          excluded.provider_updated_at = checkout_payments.provider_updated_at
          AND excluded.status_priority > checkout_payments.status_priority
        )
      )
    `),
  }

  async function mercadoPago(path, options = {}) {
    try {
      const headers = { Authorization: `Bearer ${accessToken}`, Accept: 'application/json' }
      if (options.body) headers['Content-Type'] = 'application/json'
      const response = await request(mercadoPagoApi + path, {
        ...options, headers, redirect: 'error', signal: AbortSignal.timeout(providerTimeoutMs),
      })
      if (response.ok) return await response.json()
    } catch {
      // Transient errors are retried through the same saved order or webhook.
    }
    throw paymentError(502, 'O Mercado Pago está indisponível. Tente novamente em instantes.')
  }

  function courseAccess(userId, courseId) {
    const priceCents = getCoursePrice(activeCourses.get(courseId))
    const requiresPayment = priceCents > 0
    const allowed = priceCents !== null && (!requiresPayment || !enforcementEnabled
      || Boolean(userId && orders.hasAccess.get(userId, mode, courseId)))
    return { allowed, requiresPayment, priceCents, checkoutAvailable }
  }

  function summarizeOrder(order, now = Date.now()) {
    const payments = orders.paymentStates.all(order.id)
    const approved = payments.includes('approved')
    const held = payments.includes('held')
    const pending = payments.includes('pending')
    const latest = payments[0]
    let status = latest || (order.expires_at <= now ? 'expired' : 'pending')
    if (held) status = 'held'
    if (pending && !held) status = 'pending'
    if (approved) status = 'approved'
    const canPay = checkoutAvailable && order.expires_at > now && !pending
      && (status === 'pending' || status === 'rejected')
    return {
      id: order.id,
      status,
      courseIds: orders.courseIds.all(order.id),
      amountCents: order.amount_cents,
      checkoutUrl: canPay ? order.checkout_url : null,
      testMode: order.mode === 'test',
    }
  }

  const reserveOrder = database.transaction((userId, courseIds, amountCents, now) => {
    if (courseIds.some(courseId => orders.hasAccess.get(userId, mode, courseId))) {
      throw paymentError(409, 'Sua conta já tem acesso a um dos cursos escolhidos.')
    }
    const selected = courseIds.join(',')
    for (const existing of orders.activeByUser.all(userId, mode, now)) {
      const order = summarizeOrder(existing, now)
      if (!order.courseIds.some(id => courseIds.includes(id))) continue
      if (order.courseIds.join(',') === selected) {
        if (order.checkoutUrl || !['pending', 'rejected'].includes(order.status)) return { summary: order }
        if (existing.checkout_url || existing.expires_at <= now) return { summary: order }
        const claimUntil = now + checkoutClaimMs
        if (!orders.claim.run(claimUntil, existing.id, now).changes) {
          throw paymentError(409, 'Estamos preparando seu pedido. Tente novamente em instantes.')
        }
        return { id: existing.id, expiresAt: existing.expires_at, claimUntil }
      }
      throw paymentError(409, 'Há outro pedido em andamento para um dos cursos escolhidos.')
    }

    const id = randomUUID()
    const expiresAt = now + checkoutLifetimeMs
    const claimUntil = now + checkoutClaimMs
    orders.insert.run(id, userId, mode, amountCents, expiresAt)
    for (const courseId of courseIds) orders.addCourse.run(id, courseId)
    orders.claim.run(claimUntil, id, now)
    return { id, expiresAt, claimUntil }
  })

  async function createCheckout({ user, courseIds }) {
    if (!checkoutAvailable) throw paymentError(503, 'As compras estão temporariamente indisponíveis.')
    if (!user?.id || !user?.email) throw paymentError(401, 'Entre na sua conta para comprar.')
    if (!Array.isArray(courseIds) || ![1, COMBO_COURSE_COUNT].includes(courseIds.length)
      || new Set(courseIds).size !== courseIds.length
      || !courseIds.every(id => typeof id === 'string' && getCoursePrice(activeCourses.get(id)) === COURSE_PRICE_CENTS)) {
      throw paymentError(400, 'Escolha um curso pago ou três cursos pagos diferentes.')
    }
    const sortedIds = [...courseIds].sort()
    const combo = sortedIds.length === COMBO_COURSE_COUNT
    const amountCents = combo ? COMBO_PRICE_CENTS : COURSE_PRICE_CENTS
    const order = reserveOrder.immediate(user.id, sortedIds, amountCents, Date.now())
    if (order.summary) return order.summary

    const returnUrl = `${publicOrigin}/comprar?pedido=${order.id}`
    try {
      const preference = await mercadoPago('/checkout/preferences', {
        method: 'POST',
        body: JSON.stringify({
          items: [{
            id: combo ? 'combo-ediva-40h' : sortedIds[0],
            title: combo ? 'EDIVA — Combo de 3 cursos de 40 horas' : 'EDIVA — ' + activeCourses.get(sortedIds[0]).title,
            quantity: 1,
            currency_id: 'BRL',
            unit_price: amountCents / 100,
          }],
          payer: { email: user.email },
          external_reference: order.id,
          notification_url: `${publicOrigin}/api/payments/webhook`,
          back_urls: { success: returnUrl, pending: returnUrl, failure: returnUrl },
          auto_return: 'approved',
          statement_descriptor: 'EDIVA',
          expires: true,
          expiration_date_from: new Date(order.expiresAt - checkoutLifetimeMs).toISOString().replace('Z', '+00:00'),
          expiration_date_to: new Date(order.expiresAt).toISOString().replace('Z', '+00:00'),
        }),
      })
      const url = checkoutAddress(preference?.init_point)
      if (!url || numericId(preference?.collector_id) !== collectorId) {
        throw paymentError(502, 'O Mercado Pago retornou um checkout incompatível com a configuração.')
      }
      orders.setUrl.run(url, order.id, order.claimUntil)
      return summarizeOrder(orders.byId.get(order.id, mode))
    } finally {
      orders.release.run(order.id, order.claimUntil)
    }
  }

  function getOrder(userId, orderId) {
    if (!userId || typeof orderId !== 'string') return null
    const order = orders.byId.get(orderId, mode)
    return order && order.user_id === userId ? summarizeOrder(order) : null
  }

  async function handleWebhook({ url, headers }) {
    if (!checkoutAvailable) throw paymentError(503, 'As notificações de pagamento estão temporariamente indisponíveis.')
    const paymentId = signedPaymentId(url, headers, webhookSecret)
    if (!paymentId) throw paymentError(401, 'Assinatura de pagamento inválida.')
    if (url.searchParams.has('type') && url.searchParams.get('type') !== 'payment') return

    const payment = await mercadoPago('/v1/payments/' + paymentId)
    if (!payment || typeof payment.external_reference !== 'string') return
    const order = orders.byId.get(payment.external_reference, mode)
    if (!order) return

    const updatedAt = typeof payment.date_last_updated === 'string' ? Date.parse(payment.date_last_updated) : NaN
    const refundedCents = asCents(payment.transaction_amount_refunded)
    if (numericId(payment.id) !== paymentId || numericId(payment.collector_id) !== collectorId
      || payment.live_mode !== (mode === 'production') || payment.currency_id !== 'BRL'
      || asCents(payment.transaction_amount) !== order.amount_cents || !Number.isFinite(updatedAt)) {
      throw paymentError(422, 'Os dados do Mercado Pago não correspondem a este pedido.')
    }
    const status = paymentStatuses.get(payment.status) || 'held'
    if (status === 'approved' && refundedCents === null) {
      throw paymentError(422, 'O saldo do pagamento não foi confirmado.')
    }
    const effectiveStatus = refundedCents > 0 && status !== 'charged_back' ? 'refunded' : status
    orders.recordPayment.run(paymentId, order.id, effectiveStatus, statusPriority.get(effectiveStatus), updatedAt)
  }

  return { config, courseAccess, createCheckout, getOrder, handleWebhook }
}
