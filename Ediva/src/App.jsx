import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import AccountPage, { AccountHome, EmailConfirmationPage, PrivacyPage } from './AccountPage.jsx'
import CourseLearningPage from './CourseLearningPage.jsx'
import CourseCategories from './CourseCategories.jsx'
import AboutPage from './AboutPage.jsx'
import PurchasePage from './PurchasePage.jsx'
import { categoryIncludesCourse, courseCategories, getCourseCategory } from './course-categories.js'
import { modulesInCourse } from '#course-materials'
import { courseCatalog } from '../shared/course-catalog.js'
import { COMBO_COURSE_COUNT, COMBO_PRICE_CENTS, COURSE_PRICE_CENTS, formatBRL, getCoursePrice } from '../shared/course-pricing.js'
import { appLink, assetLink, currentRoutePath, isPagesBuild, isStudentRoute } from './site-links.js'
import './App.css'

const logoImage = '/favicon.png'
const contactEmail = 'edivacursos@gmail.com'
const pageTitles = {
  '/': 'Aprenda, pratique e transforme',
  '/cursos': 'Cursos',
  '/sobre-a-ediva': 'Sobre a EDIVA',
  '/como-funciona': 'Como funciona',
  '/blog': 'Blog',
  '/contato': 'Contato',
  '/entrar': 'Entrar na conta',
  '/cadastro': 'Criar conta',
  '/confirmar-email': 'Confirmar e-mail',
  '/conta': 'Minha conta',
  '/comprar': 'Compra de curso',
  '/estudar/adm': 'Estudar Administração',
  '/estudar/rh': 'Estudar Gestão de Recursos Humanos',
  '/estudar/auxiliar-financeiro': 'Estudar Auxiliar Financeiro',
  '/estudar/primeiro-emprego': 'Estudar Primeiro Emprego',
  '/estudar/politica': 'Estudar Política e Cidadania',
  '/estudar/aprender-a-aprender': 'Estudar Aprender a Aprender',
  '/estudar/psicologia-no-trabalho': 'Estudar Psicologia no Trabalho',
  '/estudar/inteligencia-artificial': 'Estudar Inteligência Artificial',
  '/estudar/atendimento-ao-cliente': 'Estudar Atendimento ao Cliente',
  '/estudar/marketing-digital': 'Estudar Marketing Digital',
  '/privacidade': 'Privacidade',
}
const courses = courseCatalog.map(({ folder, moduleTitles, videoPendingModules = [], ...course }) => ({
  ...course,
  launchPrice: getCoursePrice(course),
  modules: folder ? modulesInCourse(course.id, moduleTitles).map((module) => (
    videoPendingModules.includes(module.number)
      ? { ...module, videoUrl: undefined, videoPending: true }
      : module
  )) : [],
}))
const upcomingCourses = courseCategories.flatMap((category) => category.upcoming
  .filter((title) => !courses.some((course) => course.title === title))
  .map((title) => ({ title, category: category.title, modules: [] })))
const catalogCourses = [...courses, ...upcomingCourses]

function LaunchPricing() {
  return (
    <section className="launch-pricing" aria-labelledby="launch-pricing-title">
      <h2 id="launch-pricing-title">Preços de lançamento</h2>
      <ul className="launch-pricing-list">
        <li>
          <h3>Cursos de 20 horas</h3>
          <strong>Grátis</strong>
        </li>
        <li>
          <h3>Cursos de 40 horas</h3>
          <strong>{formatBRL(COURSE_PRICE_CENTS)}</strong>
        </li>
        <li>
          <h3>Combo de {COMBO_COURSE_COUNT} cursos de 40 horas</h3>
          <strong>{formatBRL(COMBO_PRICE_CENTS)}</strong>
        </li>
      </ul>
      <div className="launch-pricing-footer">
        <p>Estude pelas apostilas e videoaulas disponíveis. Nos cursos com avaliação final, o certificado é emitido após a aprovação.</p>
        <a className="button button-outline" href={appLink('/comprar?combo=' + COMBO_COURSE_COUNT)}>Ver combo</a>
      </div>
    </section>
  )
}

const benefits = [
  {
    title: '100% online',
    description: 'Estude no seu ritmo.',
    image: '/1792417122513.webp',
    tone: 'benefit-purple',
  },
  {
    title: 'Conteúdo prático',
    description: 'Aplicação na vida real.',
    image: '/1792417136168.webp',
    tone: 'benefit-pink',
  },
  {
    title: 'Certificado EDIVA',
    description: 'Reconheça suas conquistas.',
    image: '/1792417097000.webp',
    tone: 'benefit-orange',
  },
  {
    title: 'Para todos',
    description: 'Cursos acessíveis e inclusivos.',
    image: '/1792417095393.webp',
    tone: 'benefit-violet',
  },
]

function normalizeForSearch(value) {
  return value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLocaleLowerCase('pt-BR')
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="10.8" cy="10.8" r="6.6" />
      <path d="m16 16 4.4 4.4" />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12h15M13 5l7 7-7 7" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 6.8v5.6l3.7 2.2" />
    </svg>
  )
}

function ModulesIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 3.5h8l4.5 4.6v12.4H6z" />
      <path d="M14 3.8v4.5h4.2M9 14l1.6-3 1.6 3M9.6 13h2M14.2 11h2.6M14.2 14h2.6" />
    </svg>
  )
}

function App() {
  const routePath = currentRoutePath()
  const activeCategory = routePath === '/cursos'
    ? getCourseCategory(new URLSearchParams(window.location.search).get('area'))
    : undefined
  const studyingCourse = courses.find((course) => course.id && '/estudar/' + course.id === routePath)
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [modal, setModal] = useState(null)
  const [signedInUser, setSignedInUser] = useState(null)
  const [accountChecked, setAccountChecked] = useState(isPagesBuild)
  const menuRef = useRef(null)
  const categoryMenuRef = useRef(null)
  const menuToggleRef = useRef(null)
  const searchInputRef = useRef(null)
  const searchToggleRef = useRef(null)
  const modalRef = useRef(null)
  const modalCloseRef = useRef(null)
  const modalOpenerRef = useRef(null)
  const filteredCourses = useMemo(() => {
    const visibleCourses = activeCategory
      ? catalogCourses.filter((course) => categoryIncludesCourse(activeCategory, course))
      : catalogCourses
    const queryTerms = normalizeForSearch(query.trim()).split(/\s+/).filter(Boolean)
    if (!queryTerms.length) return visibleCourses

    return visibleCourses.filter((course) => {
      const searchableText = normalizeForSearch(
        `${course.title} ${course.description || ''} ${course.category} ${course.modules.map((module) => module.title).join(' ')}`,
      )
      return queryTerms.every((term) => searchableText.includes(term))
    })
  }, [query, activeCategory])

  const closeMenu = () => {
    setMenuOpen(false)
    if (categoryMenuRef.current) categoryMenuRef.current.open = false
  }

  useEffect(() => {
    if (searchOpen) searchInputRef.current?.focus()
  }, [searchOpen])

  useEffect(() => {
    if (!searchOpen) return undefined

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setSearchOpen(false)
        searchToggleRef.current?.focus()
      }
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [searchOpen])

  useEffect(() => {
    if (isPagesBuild) return undefined
    let active = true
    fetch('/api/auth/me')
      .then((response) => response.json())
      .then((result) => {
        if (active) setSignedInUser(result.user || null)
      })
      .catch(() => {})
      .finally(() => {
        if (active) setAccountChecked(true)
      })

    return () => { active = false }
  }, [])

  const openModal = (event, content) => {
    modalOpenerRef.current = event.currentTarget
    setModal(content)
    closeMenu()
  }

  const closeModal = () => setModal(null)

  useEffect(() => {
    const categoryMenu = categoryMenuRef.current
    if (!categoryMenu) return undefined

    const handleOutsidePointer = (event) => {
      if (!categoryMenu.contains(event.target)) categoryMenu.open = false
    }
    document.addEventListener('pointerdown', handleOutsidePointer)
    return () => document.removeEventListener('pointerdown', handleOutsidePointer)
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined

    const closeOnOutsideClick = (event) => {
      if (!menuRef.current?.contains(event.target) && !menuToggleRef.current?.contains(event.target)) {
        setMenuOpen(false)
      }
    }
    const closeOnEscape = (event) => {
      if (event.key === 'Escape' && !event.defaultPrevented) {
        setMenuOpen(false)
        menuToggleRef.current?.focus()
      }
    }

    document.addEventListener('pointerdown', closeOnOutsideClick)
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick)
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [menuOpen])

  useEffect(() => {
    if (!modal) return undefined

    const previousOverflow = document.body.style.overflow
    const opener = modalOpenerRef.current
    document.body.style.overflow = 'hidden'
    const animationFrame = window.requestAnimationFrame(() => modalCloseRef.current?.focus())

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setModal(null)
        return
      }

      if (event.key !== 'Tab') return
      const focusableElements = modalRef.current?.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )
      if (!focusableElements?.length) {
        event.preventDefault()
        return
      }

      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]
      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault()
        lastElement.focus()
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault()
        firstElement.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.cancelAnimationFrame(animationFrame)
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      if (opener instanceof HTMLElement) opener.focus()
    }
  }, [modal])

  useEffect(() => {
    document.title = `${studyingCourse?.title || activeCategory?.title || pageTitles[routePath] || 'Página não encontrada'} | EDIVA`
  }, [routePath, studyingCourse, activeCategory])

  useEffect(() => {
    if (isPagesBuild && isStudentRoute(routePath)) {
      window.location.replace(appLink(routePath + window.location.search + window.location.hash))
    }
  }, [routePath])

  if (isPagesBuild && isStudentRoute(routePath)) {
    return (
      <main className="route-not-found">
        <p role="status">Abrindo a área do aluno…</p>
        <a className="button button-primary" href={appLink(routePath + window.location.search + window.location.hash)}>
          Continuar para a área do aluno
        </a>
      </main>
    )
  }

  if (routePath === '/entrar') return <AccountPage mode="login" />
  if (routePath === '/cadastro') return <AccountPage mode="signup" />
  if (routePath === '/confirmar-email') return <EmailConfirmationPage />
  if (routePath === '/conta') return <AccountHome />
  if (routePath === '/comprar') return <PurchasePage />
  if (studyingCourse) {
    return <CourseLearningPage course={studyingCourse} />
  }
  if (routePath === '/privacidade') return <PrivacyPage />

  const firstName = signedInUser?.name.trim().split(/\s+/)[0]

  return (
    <div className="public-site">
      <a className="site-skip-link" href="#site-content">Pular para o conteúdo</a>
      <header className="site-header">
        <a className="brand" href={appLink('/')} aria-label="EDIVA, início" onClick={closeMenu}>
          <span className="brand-symbol" aria-hidden="true">
            <img src={assetLink(logoImage)} alt="" />
          </span>
          <span className="brand-copy">
            <strong>EDIVA</strong>
            <span>ESCOLA DIGITAL<br />DE CURSOS LIVRES</span>
          </span>
        </a>

        <button
          ref={menuToggleRef}
          className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
          type="button"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          ref={menuRef}
          id="main-navigation"
          className={`main-nav${menuOpen ? ' is-open' : ''}`}
          aria-label="Navegação principal"
        >
          <a className={routePath === '/' ? 'active' : undefined} aria-current={routePath === '/' ? 'page' : undefined} href={appLink('/')} onClick={closeMenu}>Início</a>
          <a className={routePath === '/cursos' ? 'active' : undefined} aria-current={routePath === '/cursos' ? 'page' : undefined} href={appLink('/cursos')} onClick={closeMenu}>Cursos</a>
          <details
            className="category-menu"
            ref={categoryMenuRef}
            onKeyDown={(event) => {
              if (event.key === 'Escape' && event.currentTarget.open) {
                event.preventDefault()
                event.currentTarget.open = false
                event.currentTarget.querySelector('summary')?.focus()
              }
            }}
          >
            <summary>Categorias</summary>
            <ul>
              {courseCategories.map((category) => (
                <li key={category.id}>
                  <a href={appLink('/cursos?area=' + category.id)} onClick={closeMenu}>
                    {category.title}
                  </a>
                </li>
              ))}
            </ul>
          </details>
          <a className={routePath === '/sobre-a-ediva' ? 'active' : undefined} aria-current={routePath === '/sobre-a-ediva' ? 'page' : undefined} href={appLink('/sobre-a-ediva')} onClick={closeMenu}>Sobre a EDIVA</a>
          <a className={routePath === '/como-funciona' ? 'active' : undefined} aria-current={routePath === '/como-funciona' ? 'page' : undefined} href={appLink('/como-funciona')} onClick={closeMenu}>Como funciona</a>
          <a className={routePath === '/blog' ? 'active' : undefined} aria-current={routePath === '/blog' ? 'page' : undefined} href={appLink('/blog')} onClick={closeMenu}>Blog</a>
          <a className={routePath === '/contato' ? 'active' : undefined} aria-current={routePath === '/contato' ? 'page' : undefined} href={appLink('/contato')} onClick={closeMenu}>Contato</a>
          <div className="mobile-account-actions">
            {accountChecked && (signedInUser ? (
              <a
                className="button button-outline account-greeting"
                href={appLink('/conta')}
                onClick={closeMenu}
                aria-label={`Olá, ${firstName}. Abrir minha conta`}
              >Olá, {firstName}</a>
            ) : (
              <>
                <a className="button button-outline" href={appLink('/entrar')} onClick={closeMenu}>Entrar</a>
                <a className="button button-primary" href={appLink('/cadastro')} onClick={closeMenu}>Criar conta</a>
              </>
            ))}
          </div>
        </nav>

        {(routePath === '/' || routePath === '/cursos') && (
          <div className={`search-box${searchOpen ? ' is-open' : ''}`}>
            <input
              ref={searchInputRef}
              type="search"
              aria-label="Buscar cursos, temas ou habilidades"
              placeholder="Buscar cursos e temas…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <SearchIcon />
            <button
              ref={searchToggleRef}
              className="search-toggle"
              type="button"
              aria-label={searchOpen ? 'Fechar busca' : 'Abrir busca'}
              aria-expanded={searchOpen}
              onClick={() => setSearchOpen((open) => !open)}
            >
              <SearchIcon />
            </button>
          </div>
        )}

        <div className="account-actions">
          {accountChecked && (signedInUser ? (
            <a
              className="button button-outline account-greeting"
              href={appLink('/conta')}
              aria-label={`Olá, ${firstName}. Abrir minha conta`}
            >Olá, {firstName}</a>
          ) : (
            <>
              <a className="button button-outline" href={appLink('/entrar')}>Entrar</a>
              <a className="button button-primary" href={appLink('/cadastro')}>Criar conta</a>
            </>
          ))}
        </div>
      </header>
      <main id="site-content" tabIndex="-1">

      {routePath === '/' && (
        <section className="hero" id="inicio" aria-labelledby="hero-title">
          <div className="hero-inner">
            <div className="hero-copy">
              <h1 id="hero-title"><span>Aprenda.</span> <span>Pratique.</span> <span>Transforme.</span></h1>
              <p>Cursos 100% online, práticos e acessíveis para você desenvolver novas habilidades e conquistar mais oportunidades.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#categorias">Ver todas as categorias <ArrowIcon /></a>
                <a className="button button-outline" href={appLink('/como-funciona')}>Como funciona</a>
              </div>
            </div>
            <div className="hero-visual">
              <img src={assetLink('/1792417090917.webp')} alt="" fetchPriority="high" />
            </div>
          </div>
        </section>
      )}

      {(routePath === '/cursos' || (routePath === '/' && query.trim())) && (
      <section className={`courses-section${routePath === '/cursos' ? ' page-courses' : ''}`} id="cursos">
        <div className="section-heading">
          <div>
            {routePath === '/cursos' ? (
              <h1>{activeCategory ? activeCategory.title : <>Nossos <span>cursos</span></>}</h1>
            ) : (
              <h2>Resultados da busca</h2>
            )}
            {routePath === '/cursos' && !activeCategory && <p>Escolha uma área de conhecimento e encontre seu próximo curso.</p>}
          </div>
        </div>

        {routePath === '/cursos' && (
          <form className="catalog-area-filter" action={appLink('/cursos')} method="get">
            <label htmlFor="catalog-area">Área de conhecimento</label>
            <select id="catalog-area" name="area" defaultValue={activeCategory?.id || ''}>
              <option value="">Todas as áreas</option>
              {courseCategories.map((category) => <option value={category.id} key={category.id}>{category.title}</option>)}
            </select>
            <button className="button button-outline" type="submit">Filtrar</button>
          </form>
        )}

        {routePath === '/cursos' && !activeCategory && !query.trim() && <LaunchPricing />}

        <div className="course-grid" id="lista-de-cursos">
          {filteredCourses.map((course) => (
            <article className={`course-card${course.modules.length ? '' : ' course-card--upcoming'}`} key={course.title}>
              <div className="course-overview">
                {course.image && <img className="course-icon" src={assetLink(course.image)} alt="" loading="lazy" decoding="async" />}
                <div className="course-copy">
                  <h2>{course.title}</h2>
                  {course.description && <p>{course.description}</p>}
                  {course.id && !course.hasAssessment && <p>Questionário final em preparação.</p>}
                </div>
              </div>
              <div className="course-meta">
                {course.workloadHours && <span><ClockIcon />{course.workloadHours + ' horas'}</span>}
                <span><ModulesIcon />{course.modules.length ? `${course.modules.length} módulos` : 'Em breve'}</span>
              </div>
              {Number.isInteger(course.launchPrice) && (
                <p className="course-price">
                  <strong>{course.launchPrice === 0 ? 'Grátis' : formatBRL(course.launchPrice)}</strong>
                </p>
              )}
              {course.id && course.modules.length ? (
                <a
                  className="course-link"
                  href={appLink(`/estudar/${course.id}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Acessar curso ${course.title} (abre em nova aba)`}
                >
                  Acessar curso <ArrowIcon />
                </a>
              ) : (
                <button
                  className="course-link"
                  type="button"
                  onClick={(event) => openModal(event, { type: 'course', course })}
                  aria-label={`Ver detalhes de ${course.title}`}
                >
                  Ver detalhes <ArrowIcon />
                </button>
              )}
            </article>
          ))}
          {filteredCourses.length === 0 && (
            <div className="empty-results">
              <strong>Nenhum curso encontrado</strong>
              <p>Não encontramos resultados para “{query}”. Tente outro termo, como marketing ou informática.</p>
              <button className="text-button" type="button" onClick={() => setQuery('')}>Limpar busca</button>
            </div>
          )}
        </div>
        {query.trim() && (
          <p className="sr-only" role="status" aria-live="polite">
            {filteredCourses.length === 0
              ? 'Nenhum curso encontrado.'
              : `${filteredCourses.length} ${filteredCourses.length === 1 ? 'curso encontrado' : 'cursos encontrados'}.`}
          </p>
        )}

      </section>
      )}

      {routePath === '/' && (
        <>
          <CourseCategories courses={courses} />
          <div className="home-pricing"><LaunchPricing /></div>
        </>
      )}

      {routePath === '/sobre-a-ediva' && <AboutPage />}

      {routePath === '/' && (
      <section className="about-section" id="sobre" aria-labelledby="about-title">
        <div className="about-copy">
          <p className="section-eyebrow">SOBRE A EDIVA</p>
          <h2 id="about-title">Aprender pode abrir novos caminhos.</h2>
          <p>
            A EDIVA é uma escola digital de cursos livres. Reunimos áreas de estudo
            para quem quer desenvolver habilidades pessoais e profissionais com
            conteúdo online, prático e acessível.
          </p>
          <a className="button button-primary" href={appLink('/sobre-a-ediva')}>Conheça a EDIVA <ArrowIcon /></a>
        </div>
        <div className="about-highlight">
          <img src={assetLink('/1792417161847.webp')} alt="" loading="lazy" decoding="async" />
          <p>Aprenda no seu ritmo,<br /><strong>de onde estiver.</strong></p>
        </div>
      </section>
      )}

      {routePath === '/como-funciona' && (
      <section className="how-page" aria-labelledby="how-title">
        <div className="how-page-heading how-guide">
          <div>
            <h1 id="how-title">Como funciona estudar na EDIVA?</h1>
            <p>Veja como escolher um curso, acessar as aulas e acompanhar seu progresso pelo celular, tablet ou computador.</p>
            <span className="how-guide-details"><ClockIcon />1 min 32 s · Legendas em português</span>
          </div>
          <video
            aria-label="Como usar o site da EDIVA, do cadastro à primeira aula"
            controls
            playsInline
            preload="none"
            poster={assetLink('/como-funciona.jpg')}
            src={assetLink('/como-funciona.mp4')}
          >
            <track kind="captions" srcLang="pt-BR" label="Português (Brasil)" src={assetLink('/como-funciona.vtt')} />
            <a href={assetLink('/como-funciona.mp4')}>Abrir o vídeo de apresentação da EDIVA</a>
          </video>
        </div>
        <section className="benefits-strip how-benefits" aria-label="Vantagens de estudar na EDIVA">
          {benefits.map((benefit) => (
            <div className={`benefit-item ${benefit.tone}`} key={benefit.title}>
              <span className="benefit-symbol" aria-hidden="true">
                <img src={assetLink(benefit.image)} alt="" loading="lazy" decoding="async" />
              </span>
              <div>
                <h2>{benefit.title}</h2>
                <p>{benefit.description}</p>
              </div>
            </div>
          ))}
        </section>
        <div className="how-steps">
          <article>
            <span aria-hidden="true">1</span>
            <h2>Escolha seu curso</h2>
            <p>Encontre um curso no catálogo e entre na sua conta para começar.</p>
          </article>
          <article>
            <span aria-hidden="true">2</span>
            <h2>Estude módulo por módulo</h2>
            <p>Leia a apostila e assista à videoaula quando disponível. Ao concluir o módulo, avance para o próximo.</p>
          </article>
          <article>
            <span aria-hidden="true">3</span>
            <h2>Faça a avaliação final</h2>
            <p>Responda ao questionário depois de concluir os módulos. Com a aprovação, seu certificado fica disponível.</p>
          </article>
        </div>
        <a className="button button-primary how-courses-link" href={appLink('/cursos')}>Explorar cursos <ArrowIcon /></a>
      </section>
      )}

      {routePath === '/blog' && (
      <section className="how-page blog-page" aria-labelledby="blog-title">
        <div className="how-page-heading">
          <h1 id="blog-title">Blog da EDIVA</h1>
          <p>Em breve, você encontrará aqui dicas de estudo e novidades sobre os cursos.</p>
        </div>
        <article className="blog-coming-soon">
          <div>
            <h2>Encontre seu próximo curso</h2>
            <p>Explore as áreas de conhecimento e escolha por onde começar.</p>
          </div>
          <a className="button button-primary" href={appLink('/cursos')}>Explorar cursos <ArrowIcon /></a>
        </article>
      </section>
      )}

      {(routePath === '/' || routePath === '/contato') && (
      <section className={`contact-section${routePath === '/contato' ? ' page-contact' : ''}`} id="contato" aria-labelledby="contact-title">
        <div>
          {routePath === '/contato'
            ? <h1 id="contact-title">Fale com a nossa equipe</h1>
            : <h2 id="contact-title">Fale com a nossa equipe</h2>}
          <p>Envie suas dúvidas sobre cursos, inscrições e certificados por e-mail.</p>
        </div>
        <a className="button button-primary contact-link" href={`mailto:${contactEmail}`}>
          {contactEmail}
        </a>
      </section>
      )}

      {!['/', '/cursos', '/sobre-a-ediva', '/como-funciona', '/blog', '/contato'].includes(routePath) && (
        <section className="route-not-found">
          <p className="section-eyebrow">PÁGINA NÃO ENCONTRADA</p>
          <h1>Não encontramos essa página.</h1>
          <a className="button button-primary" href={appLink('/')}>Voltar ao início</a>
        </section>
      )}

      </main>
      <footer className="site-footer">
        <a className="footer-brand" href={appLink('/')} aria-label="EDIVA, voltar ao início">
          <img src={assetLink(logoImage)} alt="" />
          <span>EDIVA</span>
        </a>
        <nav aria-label="Navegação do rodapé">
          <a href={appLink('/cursos')}>Cursos</a>
          <a href={appLink('/#categorias')}>Categorias</a>
          <a href={appLink('/sobre-a-ediva')}>Sobre a EDIVA</a>
          <a href={appLink('/como-funciona')}>Como funciona</a>
          <a href={appLink('/blog')}>Blog</a>
          <a href={appLink('/privacidade')}>Privacidade</a>
          <a href={appLink('/contato')}>Contato</a>
        </nav>
        <p>© {new Date().getFullYear()} EDIVA. Escola Digital de Cursos Livres.</p>
      </footer>

      {modal && createPortal((
        <div
          className="modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeModal()
          }}
        >
          <section
            ref={modalRef}
            className="site-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            tabIndex={-1}
          >
            <button
              ref={modalCloseRef}
              className="modal-close"
              type="button"
              aria-label="Fechar janela"
              onClick={closeModal}
            >×</button>
            <a className="modal-brand" href={appLink('/')} onClick={closeModal}>
              <img src={assetLink(logoImage)} alt="" />
              <span>EDIVA</span>
            </a>
            <p className="modal-eyebrow">DETALHES DO CURSO</p>
            <h2 id="modal-title">{modal.course.title}</h2>
            <p className="modal-intro">{modal.course.description}</p>
            <div className="modal-course-meta">
              <span><ClockIcon />No seu ritmo</span>
              <span><ModulesIcon />{modal.course.modules.length ? `${modal.course.modules.length} PDFs` : 'Em breve'}</span>
              <span>100% online</span>
            </div>
            {modal.course.modules.length ? (
              <>
                <div className="course-module-section">
                  <h3>Materiais do curso</h3>
                  <ol className="course-module-list">
                    {modal.course.modules.map((module) => (
                      <li key={module.number}>
                        <span className="course-module-title">
                          <small>Módulo {String(module.number).padStart(2, '0')}</small>
                          <strong>{module.title}</strong>
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
                {modal.course.id && (
                  <a
                    className="button button-primary modal-action"
                    href={appLink(`/estudar/${modal.course.id}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeModal}
                  >Estudar e acompanhar progresso (nova aba)</a>
                )}
              </>
            ) : (
              <p className="modal-note">Os materiais em PDF deste curso ainda estão sendo preparados.</p>
            )}
            <a
              className="button button-primary modal-action"
              href={`mailto:${contactEmail}?subject=${encodeURIComponent(`Informações sobre o curso ${modal.course.title}`)}`}
              onClick={closeModal}
            >Falar com a EDIVA</a>
          </section>
        </div>
      ), document.body)}
    </div>
  )
}

export default App
