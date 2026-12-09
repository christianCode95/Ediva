import { useEffect, useState } from 'react'
import { appLink, assetLink } from './site-links.js'
import { courseCatalog } from '../shared/course-catalog.js'
import './AccountPage.css'

const supportEmail = 'edivacursos@gmail.com'
const brandImage = assetLink('/favicon.png')
const learningCourses = courseCatalog.filter((course) => course.id && course.moduleTitles?.length)
const learningCoursePaths = new Set(learningCourses.map((course) => '/estudar/' + course.id))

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

function AccountFrame({ children, dashboard = false }) {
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

export default function AccountPage({ mode }) {
  const isSignup = mode === 'signup'
  const requestedReturnPath = new URLSearchParams(window.location.search).get('redirect')
  const returnPath = learningCoursePaths.has(requestedReturnPath)
    ? requestedReturnPath
    : '/conta'
  const authRedirectQuery = returnPath === '/conta' ? '' : `?redirect=${encodeURIComponent(returnPath)}`
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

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
        body: JSON.stringify({ name, email, password }),
      })
      const result = await response.json()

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

  return (
    <AccountFrame>
      <h1 id="account-title">{isSignup ? 'Crie sua conta' : 'Entre na sua conta'}</h1>
      <p className="account-description">
        {isSignup
          ? 'Crie seu acesso para acompanhar sua jornada de aprendizagem. Você pode usar um e-mail fictício, como teste@exemplo.com.'
          : 'Acesse sua conta EDIVA para continuar sua jornada de aprendizagem.'}
      </p>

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
        <p>Ao criar uma conta, você informa seu nome, e-mail e senha. O e-mail é usado como identificador de acesso e não é confirmado nem usado para enviar mensagens; por isso, um endereço fictício pode ser usado. A senha é protegida por uma função de hash e não fica armazenada em texto legível. Para manter você conectado, o sistema usa um cookie de sessão protegido. O servidor também recebe dados técnicos da conexão para entregar o site e limitar tentativas abusivas.</p>

        <h2>Finalidade e armazenamento</h2>
        <p>Esses dados são usados para criar sua conta, autenticar seu acesso, manter sua sessão, registrar o progresso nos módulos, os resultados das avaliações e certificados, e proteger o serviço. As contas e o progresso ficam no banco de dados do servidor EDIVA. O cookie de sessão expira em até 30 dias e é removido quando você encerra a sessão.</p>

        <h2>Compartilhamento e conservação</h2>
        <p>Os dados são mantidos no serviço de hospedagem usado para operar a EDIVA. A EDIVA não envia o endereço informado a um serviço de e-mail nem usa os dados da conta para anúncios. Os dados da conta são mantidos enquanto ela estiver ativa ou até que você solicite a exclusão, ressalvadas obrigações legais aplicáveis.</p>

        <h2>Seus pedidos e contato</h2>
        <p>Para solicitar acesso, correção ou exclusão dos dados da sua conta, escreva para <a href={`mailto:${supportEmail}`}>{supportEmail}</a> usando o e-mail cadastrado. A equipe poderá pedir uma confirmação razoável de identidade antes de atender ao pedido.</p>

        <a className="button button-primary privacy-home-link" href={appLink('/')}>Voltar para a EDIVA</a>
      </article>
    </main>
  )
}
