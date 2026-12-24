import { useEffect, useMemo, useRef, useState } from 'react'
import CourseModuleCard from './CourseModuleCard.jsx'
import CourseStudyLayout from './CourseStudyLayout.jsx'
import ModuleStudyMaterials from './ModuleStudyMaterials.jsx'
import { appLink } from './site-links.js'
import './CourseLearningPage.css'

function formatDate(timestamp) {
  return new Intl.DateTimeFormat('pt-BR', { dateStyle: 'long' }).format(new Date(timestamp))
}

function nextStudyModule(modules, moduleNumber, completedModules, alreadyCompleted) {
  return modules.find(({ number }) => number !== moduleNumber && !completedModules.includes(number))
    ?? (alreadyCompleted ? modules.find(({ number }) => number > moduleNumber) : undefined)
}

export default function CourseLearningPage({ course }) {
  const certificatePath = '/api/courses/' + course.id + '/certificate'
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [authRequired, setAuthRequired] = useState(false)
  const [paymentRequired, setPaymentRequired] = useState(null)
  const [completionError, setCompletionError] = useState(null)
  const [completionMessage, setCompletionMessage] = useState('')
  const [focusTarget, setFocusTarget] = useState('')
  const [answers, setAnswers] = useState([])
  const [assessmentError, setAssessmentError] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [completingModule, setCompletingModule] = useState(null)
  const [studySelection, setStudySelection] = useState(null)
  const [result, setResult] = useState(null)
  const completionInFlight = useRef(false)
  const selectionVersion = useRef(0)

  useEffect(() => {
    let active = true
    fetch('/api/courses/' + course.id)
      .then(async (response) => {
        const responseData = await response.json()
        if (!response.ok) {
          if (response.status === 401 && active) setAuthRequired(true)
          if (response.status === 402 && responseData.paymentRequired && active) {
            setPaymentRequired({
              available: responseData.paymentsAvailable === true,
              issuedCertificate: responseData.certificateUrl === certificatePath,
            })
          }
          throw new Error(responseData.error || 'Não foi possível carregar o curso.')
        }
        if (active) {
          setData(responseData)
          setAnswers(Array(responseData.course.questions?.length || 0).fill(''))
        }
      })
      .catch((requestError) => {
        if (active) setError(requestError.message || 'Não foi possível conectar ao servidor.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => { active = false }
  }, [course.id, certificatePath])

  useEffect(() => {
    if (!focusTarget) return undefined
    const animationFrame = window.requestAnimationFrame(() => {
      const target = document.getElementById(focusTarget)
      if (!target) return
      target.focus({ preventScroll: true })
      target.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
        block: 'start',
      })
      setFocusTarget('')
    })

    return () => window.cancelAnimationFrame(animationFrame)
  }, [focusTarget, data])

  const completedModules = data?.progress.completedModules || []
  const modules = course.modules
  const nextPendingModule = modules.find(({ number }) => !completedModules.includes(number))
  const hasAssessment = Boolean(data?.course.hasAssessment ?? course.hasAssessment)
    && Boolean(data?.course.questions?.length)
  const allModulesCompleted = modules.length > 0 && !nextPendingModule
  const moduleGroups = useMemo(() => {
    if (!data) return []
    return (data.course.questions || []).reduce((groups, question, index) => {
      let currentGroup = groups.at(-1)
      if (!currentGroup || currentGroup.number !== question.moduleNumber) {
        currentGroup = {
          number: question.moduleNumber,
          title: question.moduleTitle,
          questions: [],
        }
        groups.push(currentGroup)
      }
      currentGroup.questions.push({ ...question, index })
      return groups
    }, [])
  }, [data])

  function selectStudy(selection) {
    selectionVersion.current += 1
    setStudySelection(selection)
  }

  function canStudyModule(moduleNumber) {
    return moduleNumber === nextPendingModule?.number || completedModules.includes(moduleNumber)
  }

  function visitModule(event, moduleNumber) {
    event.preventDefault()
    if (!canStudyModule(moduleNumber)) return
    if (studySelection && studySelection.moduleNumber !== moduleNumber) selectStudy(null)
    setFocusTarget('module-heading-' + moduleNumber)
  }

  async function continueModule(moduleNumber, method, evidence) {
    if (completionInFlight.current || !canStudyModule(moduleNumber)) return
    const selectionAtStart = selectionVersion.current
    const alreadyCompleted = completedModules.includes(moduleNumber)
    let updatedModules = completedModules

    if (!alreadyCompleted) {
      completionInFlight.current = true
      setCompletingModule(moduleNumber)
      setCompletionError(null)
      setCompletionMessage('')
      try {
        const response = await fetch('/api/courses/' + course.id + '/modules/' + moduleNumber + '/complete', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(evidence ?? {}),
        })
        const responseData = await response.json()
        if (!response.ok) {
          throw new Error(responseData.error || 'Não foi possível registrar a conclusão do módulo.')
        }

        updatedModules = responseData.completedModules
        setData((current) => ({
          ...current,
          progress: {
            ...current.progress,
            completedModules: responseData.completedModules,
            modulesCompletedAt: responseData.modulesCompletedAt,
          },
        }))
        const message = 'Módulo ' + String(moduleNumber).padStart(2, '0') + ' concluído.'
        setCompletionMessage(responseData.modulesCompletedAt && hasAssessment
          ? message + ' O questionário final está disponível.'
          : message)
      } catch (requestError) {
        setCompletionError({
          moduleNumber,
          message: requestError.message || 'Não foi possível salvar. Tente novamente.',
        })
        return
      } finally {
        completionInFlight.current = false
        setCompletingModule(null)
      }
    }

    // Preserve a study choice the student made while progress was saving.
    if (selectionVersion.current !== selectionAtStart) return
    const nextModule = nextStudyModule(modules, moduleNumber, updatedModules, alreadyCompleted)
    if (nextModule) {
      const nextMethod = nextModule.videoUrl && (method === 'video' || !nextModule.url) ? 'video' : 'pdf'
      selectStudy({ moduleNumber: nextModule.number, method: nextMethod })
      setFocusTarget('module-heading-' + nextModule.number)
      return
    }

    selectStudy(null)
    setFocusTarget(finalHeading)
  }

  async function submitAssessment(event) {
    event.preventDefault()
    const unansweredIndex = answers.findIndex((answer) => !answer)
    if (unansweredIndex !== -1) {
      setAssessmentError({ message: 'Responda todas as questões antes de enviar.', questionIndex: unansweredIndex })
      window.requestAnimationFrame(() => {
        document.getElementById('question-' + unansweredIndex + '-A')?.focus()
      })
      return
    }

    setSubmitting(true)
    setAssessmentError(null)
    try {
      const response = await fetch('/api/courses/' + course.id + '/assessment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers }),
      })
      const responseData = await response.json()
      if (!response.ok) throw new Error(responseData.error || 'Não foi possível corrigir o questionário.')
      setResult(responseData)
      setData((current) => ({
        ...current,
        progress: {
          ...current.progress,
          assessment: {
            attempts: (current.progress.assessment?.attempts || 0) + 1,
            score: responseData.score,
            failedModules: responseData.failedModules,
            completedAt: responseData.completedAt,
            certificateId: responseData.certificateId,
          },
        },
      }))
      setFocusTarget(responseData.passed ? 'certificate-heading' : 'assessment-result')
    } catch (requestError) {
      setAssessmentError({ message: requestError.message || 'Não foi possível corrigir. Tente novamente.' })
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <main className="learning-page">
        <p className="learning-status" role="status">Carregando seu curso…</p>
      </main>
    )
  }

  if (!data) {
    return (
      <main className="learning-page">
        <section className="learning-message">
          <a className="learning-brand" href={appLink('/')}>EDIVA</a>
          <h1>{authRequired ? 'Entre para acompanhar seu curso' : paymentRequired ? course.title : 'Não foi possível abrir o curso'}</h1>
          <p role="alert">{error}</p>
          {authRequired && (
            <a className="learning-button" href={appLink('/entrar?redirect=' + encodeURIComponent('/estudar/' + course.id))}>
              Entrar na conta
            </a>
          )}
          {paymentRequired?.available && (
            <a className="learning-button" href={appLink('/comprar?curso=' + encodeURIComponent(course.id))}>
              Ver pagamento
            </a>
          )}
          {paymentRequired?.issuedCertificate && (
            <a className="learning-button" href={certificatePath} download>Baixar certificado emitido</a>
          )}
          <a className="learning-back-link" href={appLink('/cursos')}>Voltar aos cursos</a>
        </section>
      </main>
    )
  }

  const assessment = data.progress.assessment
  const reviewSources = course.assessmentReviewSources
  const failedGroups = assessment?.failedModules ?? []
  const topicsToReview = failedGroups.length
    ? moduleGroups.filter((group) => failedGroups.includes(group.number))
    : moduleGroups
  const certificateAvailable = hasAssessment && Boolean(assessment?.completedAt && assessment?.certificateId)
  const finalHeading = certificateAvailable
    ? 'certificate-heading'
    : hasAssessment ? 'assessment-heading' : 'modules-completion-heading'
  const finalLabel = certificateAvailable
    ? 'Ver certificado'
    : hasAssessment ? 'Ir para o questionário final' : 'Concluir os módulos'
  const progressPercent = modules.length ? Math.round((completedModules.length / modules.length) * 100) : 0
  const nextStepLabel = nextPendingModule
    ? completedModules.length ? 'Continuar estudos' : 'Começar curso'
    : hasAssessment ? finalLabel : 'Ver conclusão'
  const moduleIndex = modules.map((module) => {
    const isActive = studySelection?.moduleNumber === module.number
    const isUnlocked = canStudyModule(module.number)
    const status = completedModules.includes(module.number) ? 'Concluído' : isActive ? 'Em estudo' : isUnlocked ? 'Disponível' : 'Bloqueado'
    const label = (
      <>
        <span className="learning-index-number"><span className="sr-only">Módulo </span>{String(module.number).padStart(2, '0')}</span>
        <span>{module.title}<small>{status}</small></span>
      </>
    )
    return (
      <li key={module.number}>
        {isUnlocked ? (
          <a
            href={'#module-heading-' + module.number}
            aria-current={isActive ? 'location' : undefined}
            onClick={(event) => visitModule(event, module.number)}
          >{label}</a>
        ) : (
          <span className="learning-index-locked">{label}</span>
        )}
      </li>
    )
  })

  return (
    <CourseStudyLayout
      course={course}
      intro={modules.some(module => module.videoUrl)
        ? 'Estude na ordem dos módulos. Para avançar, passe por todas as páginas do PDF e chegue ao fim da videoaula, quando disponível. Você pode pular trechos pela barra do vídeo.'
        : 'Leia todas as páginas do PDF de cada módulo. O botão para avançar aparece no fim da última página.'}
    >
        <section className="learning-progress learning-progress--overview" aria-labelledby="progress-heading">
          <div className="learning-progress-summary">
            <div className="learning-progress-heading">
              <h2 id="progress-heading">Seu progresso</h2>
              <strong aria-hidden="true">{progressPercent}%</strong>
            </div>
            <p>{completedModules.length} de {modules.length} módulos concluídos</p>
            <div
              className="learning-progress-track"
              role="progressbar"
              aria-label="Progresso dos módulos do curso"
              aria-valuemin="0"
              aria-valuemax={modules.length}
              aria-valuenow={completedModules.length}
              aria-valuetext={completedModules.length + ' de ' + modules.length + ' módulos concluídos'}
            >
              <span aria-hidden="true" style={{ width: progressPercent + '%' }} />
            </div>
          </div>
          <div className="learning-resume">
            <div>
              <h2>{certificateAvailable ? 'Curso concluído' : 'Próximo passo'}</h2>
              {nextPendingModule ? (
                <p>Módulo {String(nextPendingModule.number).padStart(2, '0')} — {nextPendingModule.title}</p>
              ) : (
                <p>{certificateAvailable ? 'Seu certificado está disponível.' : hasAssessment ? 'Seu questionário está disponível.' : 'Todos os módulos estão concluídos.'}</p>
              )}
            </div>
            <a
              className="learning-button"
              href={'#' + (nextPendingModule ? 'module-heading-' + nextPendingModule.number : finalHeading)}
              onClick={(event) => {
                if (nextPendingModule) visitModule(event, nextPendingModule.number)
                else {
                  event.preventDefault()
                  setFocusTarget(finalHeading)
                }
              }}
            >{nextStepLabel}</a>
          </div>
        </section>

        <p className="sr-only" role="status">{completionMessage}</p>

        <div className="learning-module-layout">
          <nav className="learning-module-index learning-module-index--desktop" aria-label="Navegação dos módulos">
            <h2>Módulos do curso</h2>
            <ol>{moduleIndex}</ol>
          </nav>
          <nav className="learning-module-index learning-module-index--compact" aria-label="Navegação dos módulos">
            <details>
              <summary>Ir para um módulo</summary>
              <ol>{moduleIndex}</ol>
            </details>
          </nav>
          <section className="learning-modules" aria-labelledby="learning-modules-heading">
            <h2 id="learning-modules-heading">Aulas e materiais</h2>
            <ol aria-label="Módulos">
              {modules.map((module) => {
                const isCompleted = completedModules.includes(module.number)
                const isActive = studySelection?.moduleNumber === module.number
                const isUnlocked = canStudyModule(module.number)
                const nextModule = nextStudyModule(modules, module.number, completedModules, isCompleted)

                return (
                  <CourseModuleCard
                    key={module.number}
                    module={module}
                    isCompleted={isCompleted}
                    isActive={isActive}
                    isLocked={!isUnlocked}
                    status={isCompleted ? 'Concluído' : isActive ? 'Em estudo' : isUnlocked ? 'Disponível' : 'Bloqueado'}
                  >
                    {isUnlocked && (
                      <ModuleStudyMaterials
                        courseId={course.id}
                        module={module}
                        studentId={data.user.id}
                        studyRequirements={data.course.modules.find(({ number }) => number === module.number)?.studyRequirements}
                        isCompleted={isCompleted}
                        completing={completingModule === module.number}
                        completionDisabled={completingModule !== null}
                        completionError={completionError?.moduleNumber === module.number ? completionError.message : undefined}
                        studySelection={studySelection}
                        onSelectStudy={selectStudy}
                        onContinue={(method, evidence) => continueModule(module.number, method, evidence)}
                        continueLabel={nextModule ? 'Próximo módulo' : finalLabel}
                      />
                    )}
                  </CourseModuleCard>
                )
              })}
            </ol>
          </section>
        </div>

        {allModulesCompleted && !hasAssessment && (
          <section className="learning-assessment" aria-labelledby="modules-completion-heading">
            <p className="learning-eyebrow">ESTUDOS CONCLUÍDOS</p>
            <h2 id="modules-completion-heading" tabIndex="-1">Todos os módulos concluídos</h2>
            <p>Seu progresso está salvo na conta e o questionário final está em preparação. O certificado será liberado após a aprovação na avaliação.</p>
            <a className="learning-back-link" href={appLink('/conta')}>Voltar para minha conta</a>
          </section>
        )}

        {allModulesCompleted && hasAssessment && !certificateAvailable && (
          <section className="learning-assessment" aria-labelledby="assessment-heading">
            <p className="learning-eyebrow">ETAPA FINAL</p>
            <h2 id="assessment-heading" tabIndex="-1">Questionário final</h2>
            <p className="learning-assessment-intro">
              São {data.course.questions.length} questões de múltipla escolha. O curso é concluído quando você
              acerta todas.
              {reviewSources
                ? ' Se errar, indicaremos quais temas revisar antes de uma nova tentativa.'
                : ' Se errar, indicaremos quais módulos revisar antes de uma nova tentativa.'}
              {assessment?.attempts ? ' Tentativas anteriores: ' + assessment.attempts + '.' : ''}
            </p>

            {reviewSources && (
              <details className="learning-review-list learning-topic-review" open={failedGroups.length > 0}>
                <summary>{failedGroups.length ? 'Temas para revisar' : 'Leituras para a avaliação'}</summary>
                <ul>
                  {topicsToReview.map((group) => (
                    <li key={group.number}>
                      <strong>{group.title}</strong>
                      <ul>
                        {reviewSources[group.number]?.map(({ label, url, moduleNumber, page }) => {
                          const pdf = modules.find((module) => module.number === moduleNumber)?.url
                          if (!pdf && !url) return null
                          return (
                            <li key={label}>
                              {pdf ? (
                                <a
                                  href={'#module-heading-' + moduleNumber}
                                  onClick={(event) => {
                                    event.preventDefault()
                                    selectStudy({ moduleNumber, method: 'pdf', page })
                                    setFocusTarget('module-heading-' + moduleNumber)
                                  }}
                                >{label}</a>
                              ) : (
                                <a href={url} target="_blank" rel="noopener noreferrer">
                                  {label} <span className="learning-new-tab">(nova aba)</span>
                                </a>
                              )}
                            </li>
                          )
                        })}
                      </ul>
                    </li>
                  ))}
                </ul>
              </details>
            )}

            {!reviewSources && failedGroups.length > 0 && (
              <div className="learning-review-list" aria-labelledby="review-heading">
                <h3 id="review-heading">Módulos para revisar</h3>
                <p>Revise o conteúdo indicado antes de tentar o questionário novamente.</p>
                <ul>
                  {failedGroups.map((moduleNumber) => {
                    const module = modules.find((item) => item.number === moduleNumber)
                    if (!module) return null
                    return (
                      <li key={moduleNumber}>
                        <a
                          href={'#module-heading-' + moduleNumber}
                          onClick={(event) => {
                            event.preventDefault()
                            selectStudy({ moduleNumber, method: module.url ? 'pdf' : 'video' })
                            setFocusTarget('module-heading-' + moduleNumber)
                          }}
                        >
                          Revisar o módulo {String(moduleNumber).padStart(2, '0')}: {module.title}
                          <span className="learning-new-tab">{module.videoUrl ? '(PDF ou videoaula)' : '(PDF)'}</span>
                        </a>
                      </li>
                    )
                  })}
                </ul>
              </div>
            )}

            {result && !result.passed && (
              <div className="learning-result" id="assessment-result" role="status" tabIndex="-1">
                <p>
                  Você acertou {result.score} de {result.total} questões. Revise os {reviewSources ? 'temas' : 'módulos'} indicados e tente novamente.
                </p>
                <a href="#assessment-form">Ir para uma nova tentativa</a>
              </div>
            )}

            <form id="assessment-form" noValidate onSubmit={submitAssessment}>
              {moduleGroups.map((group) => (
                <fieldset className="learning-question-group" key={group.number}>
                  <legend>{reviewSources ? group.title : `Módulo ${String(group.number).padStart(2, '0')} — ${group.title}`}</legend>
                  {group.questions.map((question, questionIndex) => (
                    <fieldset className="learning-question" key={group.number + '-' + questionIndex}>
                      <legend>{questionIndex + 1}. {question.text}</legend>
                      {question.options.map((option) => (
                        <label key={option.key} htmlFor={'question-' + question.index + '-' + option.key}>
                          <input
                            id={'question-' + question.index + '-' + option.key}
                            checked={answers[question.index] === option.key}
                            name={'question-' + question.index}
                            onChange={() => {
                              if (assessmentError?.questionIndex === question.index) setAssessmentError(null)
                              setAnswers((current) => current.map((answer, index) => (
                                index === question.index ? option.key : answer
                              )))
                            }}
                            type="radio"
                            value={option.key}
                            required
                            aria-invalid={assessmentError?.questionIndex === question.index || undefined}
                            aria-describedby={assessmentError?.questionIndex === question.index ? 'assessment-error' : undefined}
                          />
                          <span><strong>{option.key})</strong> {option.text}</span>
                        </label>
                      ))}
                    </fieldset>
                  ))}
                </fieldset>
              ))}
              <div className="learning-assessment-feedback">
                {assessmentError && <p className="learning-error" id="assessment-error" role="alert">{assessmentError.message}</p>}
                <p className="learning-answer-count" role="status">{answers.filter(Boolean).length} de {answers.length} questões respondidas</p>
                <button className="learning-button learning-submit" disabled={submitting} type="submit">
                  {submitting ? 'Corrigindo respostas…' : 'Enviar respostas'}
                </button>
              </div>
            </form>
          </section>
        )}

        {certificateAvailable && (
          <section className="learning-certificate-section" aria-labelledby="certificate-heading">
            <div className="learning-certificate">
              <p className="learning-certificate-brand">EDIVA · ESCOLA DIGITAL DE CURSOS LIVRES</p>
              <p className="learning-eyebrow">CERTIFICADO DE CONCLUSÃO</p>
              <h2 id="certificate-heading" tabIndex="-1">Parabéns, {data.user.name}!</h2>
              <p>Este certificado reconhece a conclusão do curso</p>
              <h3>{course.title}</h3>
              <p>Concluído em {formatDate(assessment.completedAt)}</p>
              <small>Código de validação: {assessment.certificateId}</small>
            </div>
            {data.course.certificatePdfAvailable ? (
              <a className="learning-button" href={certificatePath} download>
                Baixar certificado em PDF
              </a>
            ) : (
              <button className="learning-button" onClick={() => window.print()} type="button">
                Imprimir ou salvar em PDF
              </button>
            )}
          </section>
        )}
    </CourseStudyLayout>
  )
}
