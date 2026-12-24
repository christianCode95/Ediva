import { useEffect, useRef, useState } from 'react'
import { appLink, assetLink } from './site-links.js'
import { courseCatalog } from '../shared/course-catalog.js'
import { accountReturnPath } from '../shared/account-return-path.js'
import './AccountPage.css'

const supportEmail = 'edivacursos@gmail.com'
const brandImage = assetLink('/favicon.png')
const googleMark = assetLink('/google-signin-mark.png')
const learningCourses = courseCatalog.filter((course) => course.id && course.moduleTitles?.length)
const googleErrors = {
  cancelado: 'A entrada com o Google foi cancelada.',
  gmail: 'Escolha uma conta com endereço @gmail.com para continuar.',
  falha: 'Houve um problema ao entrar com o Google. Tente novamente.',
  conflito: 'Fale com a EDIVA para concluir o vínculo deste Gmail com sua conta.',
}

function returnQuery(path) {
  return path === '/conta' ? '' : '?redirect=' + encodeURIComponent(path)
}

function AccountBrand() {
  return (
    <a className="account-brand" href={appLink('/')} aria-label="EDIVA, página inicial">
      <img src={brandImage} alt="" />
      <span>
        <strong>EDIVA</strong>
        <small>ESCOLA DIGITAL DE CURSOS LIVRES</small>
      </span>
    </a>
  )
}

export function AccountFrame({ children, dashboard = false }) {
  return (
    <main className="account-page">
      <div className={`account-frame${dashboard ? ' account-frame--dashboard' : ''}`}>
        <header className="account-frame-header">
          <AccountBrand />
          <a className="account-home-link" href={appLink('/')}>Voltar ao site</a>
        </header>
        {!dashboard && (
          <div className="account-promo">
            <p className="account-promo-title"><span>Aprenda.</span><span>Pratique.</span><span>Transforme.</span></p>
            <p>Cursos online, práticos e acessíveis para desenvolver novas habilidades.</p>
          </div>
        )}

        <section className="account-card" aria-labelledby="account-title">
          {children}
          <p className="account-privacy-note">
            Seus dados são usados para manter sua conta. Leia a{' '}
            <a href={appLink('/privacidade')}>Política de Privacidade</a>.
          </p>
        </section>
      </div>
    </main>
  )
}

function GoogleSignIn({ returnPath }) {
  return (
    <a className="account-google-button" href={'/api/auth/google/start' + returnQuery(returnPath)}>
      <span className="account-google-mark" aria-hidden="true"><img src={googleMark} alt="" /></span>
      Entrar com o Google
    </a>
  )
}

function GoogleAccountLink({ returnPath }) {
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  async function handleLink(event) {
    event.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const response = await fetch('/api/auth/google/link', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })
      const result = await response.json()
      if (!response.ok || !result.user) {
        setError(result.error || 'Houve um problema ao vincular sua conta. Tente novamente.')
        return
      }
      setPassword('')
      window.location.replace(appLink(accountReturnPath(result.redirect)))
    } catch {
      setError('A conexão com a EDIVA falhou. Tente novamente.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AccountFrame>
      <h1 id="account-title">Vincule seu Gmail</h1>
      <p className="account-description">Digite a senha que você criou na EDIVA para manter seus cursos, progresso e certificados na mesma conta.</p>
      <form className="account-form" onSubmit={handleLink}>
        <label className="account-field">
          <span>Senha da conta EDIVA</span>
          <input
            type="password"
            name="password"
            autoComplete="current-password"
            maxLength={128}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </label>
        {error && <p className="account-error" role="alert">{error}</p>}
        <button className="button button-primary account-submit" disabled={submitting} type="submit">
          {submitting ? 'Vinculando…' : 'Vincular conta'}
        </button>
      </form>
      <div className="account-flow-actions">
        <a className="button button-outline" href={appLink('/entrar' + returnQuery(returnPath))}>Voltar à entrada</a>
        <a className="account-forgot" href={`mailto:${supportEmail}`}>Ajuda com o vínculo</a>
      </div>
    </AccountFrame>
  )
}

export default function AccountPage({ mode }) {
  const query = new URLSearchParams(window.location.search)
  const returnPath = accountReturnPath(query.get('redirect'))
  const errorCode = query.get('erro-google')
  const googleError = Object.hasOwn(googleErrors, errorCode) ? googleErrors[errorCode] : ''
  const linking = mode === 'login' && query.get('vincular') === '1'
  const [config, setConfig] = useState(null)
  const [configError, setConfigError] = useState(false)

  useEffect(() => {
    if (linking) return
    const controller = new AbortController()
    fetch('/api/auth/config', { signal: controller.signal, cache: 'no-store' })
      .then(async (response) => {
        if (!response.ok) throw new Error()
        const result = await response.json()
        if (typeof result.googleAvailable !== 'boolean' || typeof result.googleRequired !== 'boolean') throw new Error()
        if (!controller.signal.aborted) setConfig(result)
      })
      .catch(() => {
        if (!controller.signal.aborted) setConfigError(true)
      })
    return () => controller.abort()
  }, [linking])

  if (linking) return <GoogleAccountLink returnPath={returnPath} />

  if (config && !config.googleRequired) {
    return <PasswordAccess mode={mode} returnPath={returnPath} googleAvailable={config.googleAvailable} googleError={googleError} />
  }

  return (
    <AccountFrame>
      <h1 id="account-title">{mode === 'signup' ? 'Crie sua conta' : 'Entre na sua conta'}</h1>
      {googleError && <p className="account-error" role="alert">{googleError}</p>}
      {config?.googleAvailable ? (
        <>
          <p className="account-description">Use seu Gmail para acessar a EDIVA e acompanhar seus cursos.</p>
          <GoogleSignIn returnPath={returnPath} />
        </>
      ) : configError || config ? (
        <p className="account-description" role="alert">
          A entrada com o Google está indisponível no momento. Tente recarregar a página.
        </p>
      ) : (
        <p className="account-description" role="status">Carregando opções de entrada…</p>
      )}
      {(config || configError) && <a className="account-forgot" href={`mailto:${supportEmail}`}>Preciso de ajuda para entrar</a>}
    </AccountFrame>
  )
}

function PasswordAccess({ mode, returnPath, googleAvailable, googleError }) {
  const isSignup = mode === 'signup'
  const authRedirectQuery = returnQuery(returnPath)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [verificationRequired, setVerificationRequired] = useState(false)
  const [resendMessage, setResendMessage] = useState('')
  const verificationHeading = useRef(null)

  useEffect(() => {
    if (verificationRequired) verificationHeading.current?.focus()
  }, [verificationRequired])

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (isSignup && password !== confirmPassword) {
      setError('As senhas não coincidem.')
      return
    }

    setSubmitting(true)
    try {
      const response = await fetch(`/api/auth/${isSignup ? 'register' : 'login'}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, ...(isSignup && { redirect: returnPath }) }),
      })
      const result = await response.json()

      if (result.verificationRequired && (response.status === 201 || response.status === 403)) {
        setVerificationRequired(true)
        setConfirmPassword('')
        return
      }
      if (!response.ok) {
        setError(result.error || 'Não foi possível concluir. Tente novamente.')
        return
      }

      window.location.replace(appLink(returnPath))
    } catch {
      setError('Não foi possível conectar ao servidor. Tente novamente em instantes.')
    } finally {
      setSubmitting(false)
    }
  }

  async function resendVerification() {
    setSubmitting(true)
    setError('')
    setResendMessage('')
    try {
      const response = await fetch('/api/auth/resend-verification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, redirect: returnPath }),
      })
      const result = await response.json()
      if (!response.ok) {
        setError(result.error || 'Não foi possível reenviar o link.')
        return
      }
      setResendMessage('Confira a caixa de entrada e a pasta de spam. Use o link mais recente.')
    } catch {
      setError('Não foi possível conectar ao servidor. Tente novamente.')
    } finally {
      setSubmitting(false)
    }
  }

  if (verificationRequired) {
    return (
      <AccountFrame>
        <h1 id="account-title" tabIndex={-1} ref={verificationHeading}>Confirme seu e-mail</h1>
        <p className="account-description">
          Abra o link da EDIVA na caixa de entrada de <strong>{email}</strong> e confirme com a senha da sua conta.
        </p>
        {resendMessage && <p className="account-notice" role="status">{resendMessage}</p>}
        {error && <p className="account-error" role="alert">{error}</p>}
        <div className="account-flow-actions">
          <a className="button button-primary" href={appLink('/entrar' + authRedirectQuery)}>Ir para o login</a>
          <button className="button button-outline" type="button" onClick={resendVerification} disabled={submitting}>
            {submitting ? 'Enviando…' : 'Reenviar link'}
          </button>
        </div>
        <p className="account-switch">
          <a href={`mailto:${supportEmail}`}>Preciso de ajuda com o e-mail</a>
        </p>
      </AccountFrame>
    )
  }

  return (
    <AccountFrame>
      <h1 id="account-title">{isSignup ? 'Crie sua conta' : 'Entre na sua conta'}</h1>
      <p className="account-description">
        {isSignup
          ? 'Use um e-mail ao qual você tem acesso para confirmar o cadastro e acompanhar seus cursos.'
          : 'Acesse sua conta EDIVA para continuar sua jornada de aprendizagem.'}
      </p>
      {googleError && <p className="account-error" role="alert">{googleError}</p>}
      {googleAvailable && (
        <div className="account-google-option">
          <GoogleSignIn returnPath={returnPath} />
          <p>Ou use seu e-mail e senha da EDIVA</p>
        </div>
      )}

      <form className="account-form" onSubmit={handleSubmit}>
        {isSignup && (
          <label className="account-field">
            <span>Nome completo</span>
            <input
              autoComplete="name"
              maxLength={80}
              minLength={2}
              name="name"
              onChange={(event) => setName(event.target.value)}
              placeholder="Como podemos chamar você?"
              required
              value={name}
            />
          </label>
        )}

        <label className="account-field">
          <span>E-mail</span>
          <input
            autoComplete="email"
            maxLength={254}
            name="email"
            onChange={(event) => setEmail(event.target.value)}
            placeholder="voce@exemplo.com"
            required
            type="email"
            value={email}
          />
        </label>

        <label className="account-field">
          <span>Senha</span>
          <input
            autoComplete={isSignup ? 'new-password' : 'current-password'}
            maxLength={128}
            minLength={isSignup ? 12 : undefined}
            name="password"
            onChange={(event) => setPassword(event.target.value)}
            placeholder={isSignup ? 'Pelo menos 12 caracteres' : 'Digite sua senha'}
            required
            type="password"
            value={password}
          />
        </label>

        {isSignup && (
          <label className="account-field">
            <span>Confirme sua senha</span>
            <input
              autoComplete="new-password"
              maxLength={128}
              name="confirm-password"
              onChange={(event) => setConfirmPassword(event.target.value)}
              placeholder="Digite a senha novamente"
              required
              type="password"
              value={confirmPassword}
            />
          </label>
        )}

        {error && <p className="account-error" role="alert">{error}</p>}

        <button className="button button-primary account-submit" disabled={submitting} type="submit">
          {submitting ? 'Aguarde…' : isSignup ? 'Criar conta' : 'Entrar'}
        </button>
      </form>

      {!isSignup && (
        <a className="account-forgot" href={`mailto:${supportEmail}?subject=${encodeURIComponent('Ajuda com acesso à minha conta EDIVA')}`}>
          Esqueceu sua senha? Fale com a EDIVA
        </a>
      )}

      {isSignup ? (
        <p className="account-switch">Já tem uma conta? <a href={appLink(`/entrar${authRedirectQuery}`)}>Entrar</a></p>
      ) : (
        <p className="account-switch">Ainda não tem conta? <a href={appLink(`/cadastro${authRedirectQuery}`)}>Criar conta</a></p>
      )}
    </AccountFrame>
  )
}

export function EmailConfirmationPage() {
  const [{ token, returnPath }] = useState(() => {
    const query = new URLSearchParams(window.location.hash.slice(1))
    return { token: query.get('token'), returnPath: accountReturnPath(query.get('redirect')) }
  })
  const linkValid = Boolean(token && /^[A-Za-z0-9_-]{43}$/.test(token))
  const [password, setPassword] = useState('')
  const [verified, setVerified] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const verificationHeading = useRef(null)

  useEffect(() => {
    if (verified) verificationHeading.current?.focus()
  }, [verified])

  async function confirmEmail(event) {
    event.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const response = await fetch('/api/auth/verify-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, password }),
      })
      const result = await response.json()
      if (!response.ok || !result.verified) {
        setError(result.error || 'Não foi possível confirmar este link.')
        return
      }
      setPassword('')
      window.history.replaceState(null, '', window.location.pathname)
      setVerified(true)
    } catch {
      setError('Não foi possível conectar ao servidor. Tente novamente.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AccountFrame>
      <h1 id="account-title" tabIndex={-1} ref={verificationHeading}>{verified ? 'E-mail confirmado' : 'Confirme seu e-mail'}</h1>
      {verified ? (
        <p className="account-description" role="status">Seu cadastro está confirmado. Entre na conta para acessar seus cursos.</p>
      ) : linkValid ? (
        <>
          <p className="account-description">Digite a senha da sua conta para concluir a confirmação do e-mail.</p>
          <form className="account-form" onSubmit={confirmEmail}>
            <label className="account-field">
              <span>Senha da conta</span>
              <input
                type="password"
                autoComplete="current-password"
                maxLength={128}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </label>
            {error && <p className="account-error" role="alert">{error}</p>}
            <button className="button button-primary account-submit" disabled={submitting} type="submit">
              {submitting ? 'Confirmando…' : 'Confirmar e-mail'}
            </button>
          </form>
        </>
      ) : (
        <p className="account-description" role="alert">Abra o link completo que você recebeu por e-mail. Você pode solicitar outro link ao entrar na conta.</p>
      )}
      <div className="account-flow-actions">
        <a className={verified || !linkValid ? 'button button-primary' : 'account-forgot'} href={appLink('/entrar' + returnQuery(returnPath))}>Entrar na conta</a>
      </div>
    </AccountFrame>
  )
}

export function AccountHome() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [signingOut, setSigningOut] = useState(false)

  useEffect(() => {
    let active = true
    fetch('/api/auth/me')
      .then(async (response) => {
        const result = await response.json()
        if (!active) return
        if (!response.ok) throw new Error(result.error || 'Não foi possível abrir sua conta.')
        if (!result.user) {
          window.location.replace(appLink('/entrar'))
          return
        }
        setUser(result.user)
      })
      .catch((requestError) => {
        if (active) setError(requestError.message || 'Não foi possível conectar ao servidor.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => { active = false }
  }, [])

  async function handleSignOut() {
    setSigningOut(true)
    try {
      const response = await fetch('/api/auth/logout', { method: 'POST' })
      if (!response.ok) throw new Error('Não foi possível encerrar a sessão.')
      window.location.replace(appLink('/'))
    } catch {
      setError('Não foi possível encerrar a sessão. Tente novamente.')
      setSigningOut(false)
    }
  }

  return (
    <AccountFrame dashboard>
      <h1 id="account-title">{loading ? 'Abrindo sua conta…' : `Olá, ${user?.name || 'estudante'}!`}</h1>
      {error && <p className="account-error" role="alert">{error}</p>}
      {user && (
        <>
          <div className="account-profile-row">
            <dl className="account-profile">
              <div><dt>Nome</dt><dd>{user.name}</dd></div>
              <div><dt>E-mail</dt><dd>{user.email}</dd></div>
            </dl>
            <button className="account-signout" disabled={signingOut} onClick={handleSignOut} type="button">
              {signingOut ? 'Saindo…' : 'Sair da conta'}
            </button>
          </div>
          <section className="account-course-panel" aria-labelledby="account-courses-title">
            <h2 id="account-courses-title">Escolha um curso</h2>
            <p>Inicie um curso ou continue de onde parou. Seu progresso fica salvo na sua conta.</p>
            <div className="account-course-links">
              {learningCourses.map((course) => (
                <a href={appLink('/estudar/' + course.id)} key={course.id}>
                  {course.image && <img src={assetLink(course.image)} alt="" width="46" height="46" loading="lazy" />}
                  <span>
                    <strong>{course.title}</strong>
                    <small>
                      {course.workloadHours ? `${course.workloadHours} horas · ` : ''}
                      {course.moduleTitles.length} módulos
                    </small>
                  </span>
                </a>
              ))}
            </div>
            <a className="button button-primary" href={appLink('/cursos')}>Conhecer todos os cursos</a>
          </section>
        </>
      )}
      {!loading && !user && !error && <p className="account-description">Redirecionando para a entrada…</p>}
    </AccountFrame>
  )
}

export function PrivacyPage() {
  return (
    <main className="account-page privacy-page">
      <article className="privacy-card">
        <AccountBrand />
        <p className="account-eyebrow">DADOS E PRIVACIDADE</p>
        <h1>Política de Privacidade</h1>
        <p className="account-description">
          Esta página explica quais dados são usados para criar e manter uma conta EDIVA.
        </p>

        <h2>Dados utilizados</h2>
        <p>Ao entrar com o Google, a EDIVA recebe o nome, o endereço Gmail confirmado e um identificador da conta para vincular seu acesso. Para contas criadas com senha na EDIVA, usamos o e-mail para enviar o link de confirmação e protegemos a senha com uma função de hash. Um cookie de sessão protegido mantém você conectado. O servidor também recebe dados técnicos da conexão para entregar o site e limitar tentativas abusivas.</p>

        <h2>Finalidade e armazenamento</h2>
        <p>Esses dados são usados para criar sua conta, autenticar seu acesso, manter sua sessão, registrar o progresso nos módulos, os resultados das avaliações e certificados, e proteger o serviço. As contas e o progresso ficam no banco de dados do servidor EDIVA. O cookie de sessão expira em até 30 dias e é removido quando você encerra a sessão.</p>

        <h2>Compartilhamento e conservação</h2>
        <p>O serviço de hospedagem armazena os dados da conta e o serviço de envio recebe o endereço para entregar o link de confirmação. Em cursos pagos, a EDIVA envia o e-mail ao Mercado Pago para iniciar a compra. O Mercado Pago processa o pagamento em seu próprio site. A EDIVA registra a situação da transação para liberar o acesso contratado. Os dados da conta são mantidos enquanto ela estiver ativa ou até que você solicite a exclusão, ressalvadas obrigações legais aplicáveis.</p>

        <h2>Seus pedidos e contato</h2>
        <p>Para solicitar acesso, correção ou exclusão dos dados da sua conta, escreva para <a href={`mailto:${supportEmail}`}>{supportEmail}</a> usando o e-mail cadastrado. A equipe poderá pedir uma confirmação razoável de identidade antes de atender ao pedido.</p>

        <a className="button button-primary privacy-home-link" href={appLink('/')}>Voltar para a EDIVA</a>
      </article>
    </main>
  )
}
