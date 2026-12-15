import assert from 'node:assert/strict'
import { createHmac } from 'node:crypto'
import test from 'node:test'
import Database from 'better-sqlite3'
import { createPayments } from '../server/payments.js'

const owner = { id: 'owner', email: 'buyer@example.test' }
const outsider = { id: 'outsider', email: 'other@example.test' }
const paidCourse = 'adm'
const seller = '123456'
const fakeWebhookSecret = 'test-signing-secret'
const portal = 'https://ediva.example.test'
const fakeCheckout = 'https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=456'

function setup(t, { production = true, configured = true, mode = 'production' } = {}) {
  const database = new Database(':memory:')
  t.after(() => database.close())
  database.pragma('foreign_keys = ON')
  database.exec("CREATE TABLE users (id TEXT PRIMARY KEY); INSERT INTO users VALUES ('owner'), ('outsider');")
  const providerData = new Map()
  const calls = []
  let preference = { init_point: fakeCheckout, collector_id: seller }
  const env = configured ? {
    EDIVA_PAYMENTS_MODE: mode,
    EDIVA_MP_ACCESS_TOKEN: 'fake-access-token',
    EDIVA_MP_WEBHOOK_SECRET: fakeWebhookSecret,
    EDIVA_MP_COLLECTOR_ID: seller,
    EDIVA_PUBLIC_APP_URL: portal,
  } : {}

  const payments = createPayments({
    database,
    isProduction: production,
    env,
    async request(url, options) {
      calls.push({ url, options })
      if (options.method === 'POST') return Response.json(preference)
      const payment = providerData.get(url.split('/').at(-1))
      return payment ? Response.json(payment) : new Response(null, { status: 404 })
    },
  })
  return {
    database, calls, payments, providerData,
    replacePreference(response) { preference = response },
  }
}

function event(id = '123', secret = fakeWebhookSecret) {
  const url = new URL(portal + '/api/payments/webhook')
  url.searchParams.set('type', 'payment')
  url.searchParams.set('data.id', id)
  const ts = String(Date.now())
  const requestId = 'provider-request-1'
  const signature = createHmac('sha256', secret)
    .update(`id:${id};request-id:${requestId};ts:${ts};`).digest('hex')
  return { url, headers: { 'x-request-id': requestId, 'x-signature': `ts=${ts},v1=${signature}` } }
}

function verifiedPayment(order, values = {}) {
  return {
    id: '123', collector_id: seller, currency_id: 'BRL', live_mode: true,
    external_reference: order.id, transaction_amount: order.amountCents / 100,
    transaction_amount_refunded: 0, date_last_updated: '2026-01-01T12:00:00Z',
    status: 'approved', ...values,
  }
}

test('enforces paid courses in production before checkout is configured', async t => {
  const { payments } = setup(t, { configured: false })
  assert.equal(payments.config.checkoutAvailable, false)
  assert.equal(payments.courseAccess(owner.id, paidCourse).allowed, false)
  assert.equal(payments.courseAccess(owner.id, 'primeiro-emprego').allowed, true)
  await assert.rejects(payments.createCheckout({ user: owner, courseIds: [paidCourse] }), { statusCode: 503 })

  const local = setup(t, { production: false, configured: false }).payments
  assert.equal(local.courseAccess(owner.id, paidCourse).allowed, true)
})

test('prices fixed carts in BRL and reuses a checkout for a matching unpaid order', async t => {
  const { payments, calls, providerData } = setup(t)
  for (const cart of [
    [], ['primeiro-emprego'], [paidCourse, paidCourse, 'rh'],
    [paidCourse, 'rh'], ['inventado'], ['__proto__'],
  ]) {
    await assert.rejects(payments.createCheckout({ user: owner, courseIds: cart }), { statusCode: 400 })
  }
  assert.equal(calls.length, 0)
  const courseIds = [paidCourse, 'rh', 'secretaria-escolar']
  const checkout = payments.createCheckout({ user: owner, courseIds })
  await assert.rejects(payments.createCheckout({ user: owner, courseIds }), { statusCode: 409 })
  const order = await checkout
  assert.deepEqual(order, await payments.createCheckout({ user: owner, courseIds: courseIds.toReversed() }))
  await assert.rejects(payments.createCheckout({ user: owner, courseIds: [paidCourse] }), { statusCode: 409 })
  assert.equal(calls.length, 1)
  assert.equal(order.amountCents, 11_990)
  assert.equal(order.checkoutUrl, fakeCheckout)
  const submitted = JSON.parse(calls[0].options.body)
  assert.equal(submitted.items[0].currency_id, 'BRL')
  assert.equal(submitted.items[0].unit_price, 119.9)
  assert.equal(submitted.external_reference, order.id)
  assert.equal(submitted.back_urls.pending, portal + '/comprar?pedido=' + order.id)
  assert.equal(submitted.payment_methods, undefined)
  assert.equal(payments.getOrder(outsider.id, order.id), null)
  providerData.set('123', verifiedPayment(order))
  await payments.handleWebhook(event())
  assert.ok(courseIds.every(id => payments.courseAccess(owner.id, id).allowed))
  await assert.rejects(payments.createCheckout({ user: owner, courseIds: [paidCourse] }), { statusCode: 409 })
})

test('uses a fresh provider lookup and grants access only after matching approval', async t => {
  const { payments, calls, providerData } = setup(t)
  const order = await payments.createCheckout({ user: owner, courseIds: [paidCourse] })
  assert.equal(order.amountCents, 4_990)
  const signedEvent = event()
  await assert.rejects(payments.handleWebhook(event('123', 'wrong-secret')), { statusCode: 401 })
  assert.equal(calls.length, 1)

  for (const mismatch of [
    { collector_id: '999' }, { live_mode: false }, { currency_id: 'USD' },
    { transaction_amount: '49.89' }, { transaction_amount_refunded: null }, { id: '321' },
  ]) {
    providerData.set('123', verifiedPayment(order, mismatch))
    await assert.rejects(payments.handleWebhook(signedEvent), { statusCode: 422 })
    assert.equal(payments.courseAccess(owner.id, paidCourse).allowed, false)
  }

  providerData.set('123', verifiedPayment(order, { status: 'pending' }))
  await payments.handleWebhook(signedEvent)
  assert.equal(payments.getOrder(owner.id, order.id).checkoutUrl, null)
  assert.equal(payments.courseAccess(owner.id, paidCourse).allowed, false)
  providerData.set('123', verifiedPayment(order, { date_last_updated: '2026-01-01T12:01:00Z' }))
  await payments.handleWebhook(signedEvent)
  await payments.handleWebhook(signedEvent)
  assert.equal(payments.getOrder(owner.id, order.id).status, 'approved')
  assert.equal(payments.courseAccess(owner.id, paidCourse).allowed, true)
  assert.equal(payments.courseAccess(outsider.id, paidCourse).allowed, false)
})

test('revokes access after a dispute or partial refund and ignores older state', async t => {
  const { payments, providerData } = setup(t)
  const order = await payments.createCheckout({ user: owner, courseIds: [paidCourse] })
  const signedEvent = event()
  providerData.set('123', verifiedPayment(order))
  await payments.handleWebhook(signedEvent)
  providerData.set('123', verifiedPayment(order, { status: 'in_mediation', date_last_updated: '2026-01-01T12:01:00Z' }))
  await payments.handleWebhook(signedEvent)
  assert.equal(payments.courseAccess(owner.id, paidCourse).allowed, false)
  assert.equal(payments.getOrder(owner.id, order.id).status, 'held')
  providerData.set('123', verifiedPayment(order, {
    transaction_amount_refunded: '0.01', date_last_updated: '2026-01-01T12:02:00Z',
  }))
  await payments.handleWebhook(signedEvent)
  providerData.set('123', verifiedPayment(order))
  await payments.handleWebhook(signedEvent)
  assert.equal(payments.getOrder(owner.id, order.id).status, 'refunded')
  assert.equal(payments.courseAccess(owner.id, paidCourse).allowed, false)
})

test('refuses a mismatched checkout and validates test-mode payments separately', async t => {
  const { database, payments, replacePreference, providerData } = setup(t, { mode: 'test' })
  replacePreference({ init_point: 'https://outside.example.test/checkout', collector_id: seller })
  await assert.rejects(payments.createCheckout({ user: owner, courseIds: [paidCourse] }), { statusCode: 502 })
  replacePreference({ init_point: fakeCheckout, collector_id: seller })
  const order = await payments.createCheckout({ user: owner, courseIds: [paidCourse] })
  assert.equal(order.testMode, true)
  providerData.set('123', verifiedPayment(order))
  await assert.rejects(payments.handleWebhook(event()), { statusCode: 422 })
  providerData.set('123', verifiedPayment(order, { live_mode: false }))
  await payments.handleWebhook(event())
  assert.equal(payments.courseAccess(owner.id, paidCourse).allowed, true)

  const production = createPayments({ database, isProduction: true, env: {} })
  assert.equal(production.courseAccess(owner.id, paidCourse).allowed, false)
  assert.equal(production.getOrder(owner.id, order.id), null)
})
