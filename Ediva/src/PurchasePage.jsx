import { useEffect, useState } from 'react'
import { COMBO_COURSE_COUNT, COMBO_PRICE_CENTS, formatBRL, getCoursePrice } from '../shared/course-pricing.js'
import { courseCatalog } from '../shared/course-catalog.js'
import { AccountFrame } from './AccountPage.jsx'
import { appLink } from './site-links.js'

const paidCourses = courseCatalog.filter((course) => course.id && course.folder && course.moduleTitles?.length && getCoursePrice(course) > 0)
const paidCourseById = new Map(paidCourses.map((course) => [course.id, course]))
const orderIdPattern = /^[a-f\d]{8}(?:-[a-f\d]{4}){3}-[a-f\d]{12}$/i
const paymentStatuses = {
  pending: {
    heading: 'Aguardando confirmação do pagamento',
    description: 'Assim que o Mercado Pago confirmar o pagamento, os cursos aparecem como disponíveis.',
  },
  approved: {
    heading: 'Pagamento confirmado',
    description: 'Você já pode acessar os cursos desta compra.',
  },
  rejected: {
    heading: 'Pagamento recusado',
    description: 'Você pode tentar novamente com outro meio de pagamento disponível.',
  },
  cancelled: {
    heading: 'Pagamento cancelado',
    description: 'Você pode iniciar uma nova compra.',
  },
  expired: {
    heading: 'Pedido expirado',
    description: 'Inicie uma nova compra para receber outro link de pagamento.',
  },
  refunded: {
    heading: 'Pagamento estornado',
    description: 'O acesso dos cursos desta compra foi encerrado.',
  },
  charged_back: {
    heading: 'Pagamento contestado',
    description: 'Fale com a EDIVA se precisar de ajuda com este pedido.',
  },
  held: {
    heading: 'Pagamento em análise',
    description: 'Acompanhe o pedido enquanto o Mercado Pago analisa o pagamento.',
  },
}

function checkoutLink(value) {
  if (typeof value !== 'string') return null
  try {
    const url = new URL(value)
    if (url.protocol !== 'https:' || url.username || url.password || url.port
      || !/(^|\.)mercadopago\.com(\.br)?$/.test(url.hostname)) return null
    return url.href
  } catch {
    return null
  }
}

function PurchaseLogin({ returnPath }) {
  const query = '?redirect=' + encodeURIComponent(returnPath)
  return (
    <div className="account-flow-actions">
      <a className="button button-primary" href={appLink('/entrar' + query)}>Entrar na conta</a>
      <a className="button button-outline" href={appLink('/cadastro' + query)}>Criar conta</a>
    </div>
  )
}

function OrderStatus({ orderId }) {
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [authRequired, setAuthRequired] = useState(false)
  const [refreshing, setRefreshing] = useState(true)
  const [refresh, setRefresh] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    let timer
    let attempts = 0
    async function readStatus() {
      setRefreshing(true)
      try {
        const response = await fetch('/api/payments/orders/' + orderId, {
          signal: controller.signal,
          cache: 'no-store',
        })
        if (controller.signal.aborted) return
        if (response.status === 401) {
          setAuthRequired(true)
          return
        }
        const data = await response.json()
        if (controller.signal.aborted) return
        if (!response.ok) {
          setError(data.error || 'Não foi possível consultar o pedido.')
          return
        }
        setError('')
        setResult(data)
        if (['pending', 'held'].includes(data.status) && ++attempts < 12) {
          timer = window.setTimeout(readStatus, 5000)
        }
      } catch {
        if (!controller.signal.aborted) setError('Não foi possível consultar o pedido. Tente novamente.')
      } finally {
        if (!controller.signal.aborted) setRefreshing(false)
      }
    }
    void readStatus()
    return () => {
      controller.abort()
      window.clearTimeout(timer)
    }
  }, [orderId, refresh])

  if (authRequired) {
    return (
      <>
        <h1 id="account-title">Entre para acompanhar a compra</h1>
        <p className="account-description">Use a conta em que você iniciou o pedido.</p>
        <PurchaseLogin returnPath={'/comprar?pedido=' + orderId} />
      </>
    )
  }

  const status = result && Object.hasOwn(paymentStatuses, result.status) ? paymentStatuses[result.status] : null
  const courses = Array.isArray(result?.courseIds)
    ? result.courseIds.map((id) => paidCourseById.get(id)).filter(Boolean)
    : []
  const pending = result?.status === 'pending'
  const inReview = result?.status === 'held'
  const approved = result?.status === 'approved'
  const canRetryPurchase = ['rejected', 'cancelled', 'expired'].includes(result?.status)
  const retryPath = courses.length === COMBO_COURSE_COUNT
    ? '/comprar?combo=' + COMBO_COURSE_COUNT
    : courses[0] && '/comprar?curso=' + courses[0].id
  const resume = (pending || result?.status === 'rejected') && checkoutLink(result.checkoutUrl)

  return (
    <>
      <h1 id="account-title">{status?.heading || 'Status do pedido'}</h1>
      <div aria-live="polite">
        {!result && !error && <p className="account-description">Consultando o pedido…</p>}
        {status && <p className="account-description">{status.description}</p>}
        {error && <p className="account-error" role="alert">{error}</p>}
      </div>
      {result?.testMode === true && <p className="account-notice">Pedido em ambiente de teste.</p>}
      {courses.length > 0 && (
        <ul className="purchase-items">
          {courses.map((course) => (
            <li key={course.id}>
              <strong>{course.title}</strong>
              {approved && <a className="button button-primary" href={appLink('/estudar/' + course.id)}>Acessar curso</a>}
            </li>
          ))}
        </ul>
      )}
      {Number.isSafeInteger(result?.amountCents) && <p className="purchase-total">Total do pedido <strong>{formatBRL(result.amountCents)}</strong></p>}
      <div className="account-flow-actions">
        {(pending || inReview || error) && (
          <button className="button button-outline" type="button" disabled={refreshing} onClick={() => setRefresh((value) => value + 1)}>
            {refreshing ? 'Consultando…' : 'Atualizar situação'}
          </button>
        )}
        {resume && <a className="button button-primary" href={resume}>Continuar no Mercado Pago</a>}
        {canRetryPurchase && !resume && retryPath && <a className="button button-primary" href={appLink(retryPath)}>Iniciar nova compra</a>}
        <a className="button button-outline" href={appLink('/conta')}>Minha conta</a>
      </div>
    </>
  )
}

function CheckoutForm({ course, combo }) {
  const [session, setSession] = useState(null)
  const [selected, setSelected] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const price = combo ? COMBO_PRICE_CENTS : getCoursePrice(course)
  const returnPath = combo ? '/comprar?combo=' + COMBO_COURSE_COUNT : '/comprar?curso=' + course.id

  useEffect(() => {
    const controller = new AbortController()
    const options = { signal: controller.signal, cache: 'no-store' }
    Promise.all([
      fetch('/api/auth/me', options),
      fetch('/api/payments/config', options),
    ])
      .then(async ([accountResponse, paymentsResponse]) => {
        if (!paymentsResponse.ok || ![200, 401].includes(accountResponse.status)) throw new Error()
        const [account, config] = await Promise.all([
          accountResponse.status === 200 ? accountResponse.json() : {},
          paymentsResponse.json(),
        ])
        if (!controller.signal.aborted) setSession({
          checkoutAvailable: config.checkoutAvailable === true,
          authenticated: Boolean(account.user?.id),
          testMode: config.testMode === true,
        })
      })
      .catch(() => {
        if (!controller.signal.aborted) setError('Não foi possível consultar a disponibilidade de pagamento.')
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })
    return () => controller.abort()
  }, [])

  async function startCheckout(event) {
    event.preventDefault()
    if (!session?.authenticated || !session.checkoutAvailable || submitting || (combo && selected.length !== COMBO_COURSE_COUNT)) return
    setSubmitting(true)
    setError('')
    try {
      const response = await fetch('/api/payments/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courseIds: combo ? selected : [course.id] }),
      })
      if (response.status === 401) {
        window.location.assign(appLink('/entrar?redirect=' + encodeURIComponent(returnPath)))
        return
      }
      const data = await response.json()
      const url = checkoutLink(data.checkoutUrl)
      if (!response.ok) {
        setError(data.error || 'Não foi possível abrir o pagamento. Tente novamente.')
        return
      }
      if (url) {
        window.location.assign(url)
      } else if (typeof data.id === 'string' && orderIdPattern.test(data.id)) {
        window.location.assign(appLink('/comprar?pedido=' + data.id))
      } else {
        setError('Não foi possível abrir o pagamento. Tente novamente.')
      }
    } catch {
      setError('Não foi possível conectar ao servidor. Tente novamente.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <h1 id="account-title">{combo ? 'Combo de 3 cursos de 40 horas' : course.title}</h1>
      <p className="account-description">
        {combo ? 'Escolha três cursos de 40 horas para o combo.' : course.description}
      </p>
      {session?.testMode && <p className="account-notice">O pagamento está em ambiente de teste.</p>}
      <form className="account-form purchase-form" onSubmit={startCheckout}>
        <p className="purchase-total">Total <strong>{formatBRL(price)}</strong></p>
        {combo && (
          <fieldset className="purchase-choice-group" disabled={submitting}>
            <legend>Cursos de 40 horas</legend>
            <p className="purchase-selection" role="status">
              {selected.length} de {COMBO_COURSE_COUNT} selecionados
            </p>
            <div className="purchase-options">
              {paidCourses.map((option) => (
                <label className="purchase-option" key={option.id}>
                  <input
                    type="checkbox"
                    checked={selected.includes(option.id)}
                    disabled={selected.length >= COMBO_COURSE_COUNT && !selected.includes(option.id)}
                    onChange={(event) => {
                      const checked = event.target.checked
                      setSelected((current) => checked
                        ? [...current, option.id]
                        : current.filter((id) => id !== option.id))
                    }}
                  />
                  <span>{option.title}</span>
                </label>
              ))}
            </div>
          </fieldset>
        )}
        <p className="purchase-help">O Mercado Pago mostra as opções disponíveis de Pix, cartão de crédito e cartão de débito.</p>
        {loading && <p className="purchase-help" role="status">Consultando disponibilidade…</p>}
        {error && <p className="account-error" role="alert">{error}</p>}
        {!loading && session && !session.checkoutAvailable && (
          <p className="account-notice" role="status">As compras estão temporariamente indisponíveis.</p>
        )}
        {session?.checkoutAvailable && session.authenticated && (
          <button className="button button-primary" type="submit" disabled={submitting || (combo && selected.length !== COMBO_COURSE_COUNT)}>
            {submitting ? 'Abrindo pagamento…' : 'Pagar no Mercado Pago'}
          </button>
        )}
      </form>
      {session?.checkoutAvailable && !session.authenticated && (
        <>
          <p className="purchase-help">Entre na sua conta para associar a compra aos seus cursos.</p>
          <PurchaseLogin returnPath={returnPath} />
        </>
      )}
      <div className="account-flow-actions">
        <a className="button button-outline" href={appLink('/cursos')}>Voltar aos cursos</a>
      </div>
    </>
  )
}

export default function PurchasePage() {
  const query = new URLSearchParams(window.location.search)
  const orderId = query.get('pedido')
  const combo = query.get('combo') === String(COMBO_COURSE_COUNT)
  const course = paidCourseById.get(query.get('curso'))
  return (
    <AccountFrame dashboard>
      {orderId && orderIdPattern.test(orderId) ? (
        <OrderStatus orderId={orderId} />
      ) : !orderId && (combo || course) ? (
        <CheckoutForm course={course} combo={combo} />
      ) : (
        <>
          <h1 id="account-title">Escolha um curso para comprar</h1>
          <p className="account-description">Abra o curso de 40 horas ou o combo pelo catálogo.</p>
          <a className="button button-primary" href={appLink('/cursos')}>Ver cursos</a>
        </>
      )}
    </AccountFrame>
  )
}
