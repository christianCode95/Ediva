import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { hasReachedVideoEnd } from '../shared/study-evidence.js'

const PdfLessonReader = lazy(() => import('./PdfLessonReader.jsx'))

const emptyEvidence = { pdfPages: [], videoEndPosition: null }

function loadEvidence(storageKey, pdfPageCount, videoDuration) {
  if (!storageKey) return emptyEvidence
  try {
    const saved = JSON.parse(window.localStorage.getItem(storageKey))
    return {
      pdfPages: Array.isArray(saved?.pdfPages)
        ? [...new Set(saved.pdfPages.filter(page => Number.isInteger(page) && page > 0 && page <= pdfPageCount))]
        : [],
      videoEndPosition: hasReachedVideoEnd(saved, videoDuration) ? videoDuration : null,
    }
  } catch {
    return emptyEvidence
  }
}

export default function ModuleStudyMaterials({
  courseId,
  studentId,
  module,
  studyRequirements,
  isCompleted,
  completing,
  completionDisabled,
  completionError,
  studySelection,
  onSelectStudy,
  onContinue,
  continueLabel = 'Próximo módulo',
}) {
  const pdfPageCount = studyRequirements?.pdfPages ?? 0
  const videoDuration = studyRequirements?.videoDuration ?? null
  const tracking = Boolean(studyRequirements && onContinue) && !isCompleted
  const storageKey = studentId && studyRequirements
    ? 'ediva-study-v1:' + JSON.stringify([studentId, courseId, module.number, module.url, module.videoUrl, pdfPageCount, videoDuration])
    : null
  const [evidence, setEvidence] = useState(() => loadEvidence(storageKey, pdfPageCount, videoDuration))
  const [videoFailed, setVideoFailed] = useState(false)
  const videoRef = useRef(null)
  const pdfButtonRef = useRef(null)
  const videoButtonRef = useRef(null)
  const panelId = 'study-' + courseId + '-' + module.number
  const moduleLabel = String(module.number).padStart(2, '0')
  const method = studySelection?.moduleNumber === module.number ? studySelection.method : null
  const readingPdf = method === 'pdf'
  const canContinue = !completing && !completionDisabled
  const firstUnreadPage = tracking
    ? Array.from({ length: pdfPageCount }, (_, index) => index + 1).find(page => !evidence.pdfPages.includes(page))
    : undefined
  const pdfDone = firstUnreadPage === undefined
  const videoDone = videoDuration === null || hasReachedVideoEnd(evidence, videoDuration)

  useEffect(() => {
    if (method !== 'video') videoRef.current?.pause()
  }, [method])

  useEffect(() => {
    if (!tracking || !storageKey) return
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(evidence))
    } catch {
      // The lesson still works when the browser blocks local storage.
    }
  }, [evidence, storageKey, tracking])

  const recordPage = useCallback((page) => {
    if (!tracking || page < 1 || page > pdfPageCount) return
    setEvidence(current => current.pdfPages.includes(page) ? current : {
      ...current,
      pdfPages: [...current.pdfPages, page],
    })
  }, [pdfPageCount, tracking])

  function recordVideoEnd(video) {
    if (!tracking || videoDone) return
    const progress = { videoEndPosition: video.currentTime }
    if (hasReachedVideoEnd(progress, videoDuration)) {
      setEvidence(current => ({ ...current, ...progress }))
    }
  }

  function selectMaterial(nextMethod) {
    onSelectStudy(method === nextMethod ? null : {
      moduleNumber: module.number,
      method: nextMethod,
      page: nextMethod === 'pdf' ? firstUnreadPage : undefined,
    })
  }

  function switchMaterial(nextMethod, control) {
    selectMaterial(nextMethod)
    control.current?.focus()
  }

  const continuation = onContinue && (isCompleted || (tracking && pdfDone && videoDone)) && (
    <div className="learning-study-completion">
      <button
        className="learning-button"
        aria-disabled={!canContinue}
        onClick={() => {
          if (canContinue) onContinue(method, evidence)
        }}
        type="button"
      >
        {completing ? 'Salvando…' : continueLabel}
      </button>
      {completionError && <p className="learning-error" role="alert">{completionError}</p>}
    </div>
  )

  return (
    <div className="learning-study-materials">
      {module.videoPending && module.url && (
        <p className="learning-study-help">
          A videoaula deste módulo ainda não está disponível. Você pode estudar pelo PDF.
        </p>
      )}
      {tracking && (
        <ul className="learning-study-requirements" aria-label="Requisitos do módulo">
          {pdfPageCount > 0 && <li>PDF · {evidence.pdfPages.length} de {pdfPageCount} páginas</li>}
          {videoDuration !== null && <li>Videoaula · {videoDone ? 'Concluída' : 'Pendente'}</li>}
        </ul>
      )}
      {(module.videoUrl || module.url) && (
        <fieldset className="learning-study-methods">
          <legend className="sr-only">Materiais do módulo {moduleLabel}</legend>
          <div className="learning-study-choices">
            {module.url && (
              <button
                type="button"
                ref={pdfButtonRef}
                aria-label={'Ler PDF do módulo ' + moduleLabel}
                aria-expanded={readingPdf}
                aria-controls={panelId + '-pdf'}
                onClick={() => selectMaterial('pdf')}
              >Ler PDF</button>
            )}
            {module.videoUrl && (
              <button
                type="button"
                ref={videoButtonRef}
                aria-label={'Videoaula do módulo ' + moduleLabel}
                aria-expanded={method === 'video'}
                aria-controls={panelId + '-video'}
                onClick={() => selectMaterial('video')}
              >Videoaula</button>
            )}
          </div>
        </fieldset>
      )}

      {module.url && (
        <div className="learning-study-panel" id={panelId + '-pdf'} hidden={!readingPdf}>
          {readingPdf && (
            <Suspense fallback={<p role="status">Abrindo leitor de PDF…</p>}>
              <PdfLessonReader
                key={studySelection.page ?? 1}
                url={module.url}
                title={'PDF do módulo ' + moduleLabel + ' — ' + module.title}
                initialPage={studySelection.page}
                onPageRead={tracking ? recordPage : undefined}
                firstUnreadPage={firstUnreadPage}
              >
                {continuation}
                {tracking && pdfDone && !videoDone && module.videoUrl && (
                  <div className="learning-study-completion">
                    <button className="learning-button" type="button" onClick={() => switchMaterial('video', videoButtonRef)}>
                      Abrir videoaula
                    </button>
                  </div>
                )}
              </PdfLessonReader>
            </Suspense>
          )}
        </div>
      )}

      {module.videoUrl && (
        <div
          className="learning-study-panel learning-module-video"
          id={panelId + '-video'}
          hidden={method !== 'video'}
        >
          <video
            ref={videoRef}
            aria-label={'Videoaula do módulo ' + moduleLabel + ' — ' + module.title}
            controls
            muted={false}
            onSeeked={(event) => recordVideoEnd(event.currentTarget)}
            onEnded={(event) => {
              recordVideoEnd(event.currentTarget)
              if (document.fullscreenElement === event.currentTarget) {
                document.exitFullscreen().catch(() => {})
              }
            }}
            onError={() => setVideoFailed(true)}
            playsInline
            preload="none"
          >
            <source src={module.videoUrl} type="video/mp4" onError={() => setVideoFailed(true)} />
            Seu navegador não oferece suporte a este vídeo.
            {module.url ? ' Você pode estudar pelo PDF.' : ''}
          </video>
          {videoFailed && (
            <p className="learning-error" role="alert">
              Não foi possível reproduzir a videoaula.
              {' Tente recarregar a página para continuar.'}
            </p>
          )}
          {tracking && !videoDone && !videoFailed && (
            <p className="learning-study-help">
              Você pode pular trechos pela barra do vídeo. Chegue ao fim para concluir a videoaula.
            </p>
          )}
          {tracking && videoDone && !pdfDone && module.url && (
            <div className="learning-study-completion">
              <button className="learning-button" type="button" onClick={() => switchMaterial('pdf', pdfButtonRef)}>
                Ler páginas pendentes
              </button>
            </div>
          )}
          {method === 'video' && continuation}
        </div>
      )}
    </div>
  )
}
