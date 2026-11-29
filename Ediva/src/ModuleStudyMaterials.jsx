import { lazy, Suspense, useEffect, useRef, useState } from 'react'

const PdfLessonReader = lazy(() => import('./PdfLessonReader.jsx'))
const playbackRates = [0.75, 1, 1.25, 1.5, 2]
const playbackRateFormat = new Intl.NumberFormat('pt-BR')

export default function ModuleStudyMaterials({
  courseId,
  module,
  isCompleted,
  completing,
  completionDisabled,
  completionError,
  studySelection,
  onSelectStudy,
  onContinue,
  onVideoEnded,
  continueLabel = 'Próximo módulo',
}) {
  const [videoFailed, setVideoFailed] = useState(false)
  const [videoEnded, setVideoEnded] = useState(false)
  const [playbackRate, setPlaybackRate] = useState(1)
  const videoRef = useRef(null)
  const pdfOpener = useRef(null)
  const panelId = 'study-' + courseId + '-' + module.number
  const moduleLabel = String(module.number).padStart(2, '0')
  const selected = studySelection?.moduleNumber === module.number
  const method = selected ? studySelection.method : module.url ? 'pdf' : 'video'
  const readingPdf = selected && method === 'pdf' && Boolean(module.url)
  const canContinue = !completing && !completionDisabled

  useEffect(() => {
    if (!selected || method !== 'video') videoRef.current?.pause()
  }, [selected, method])

  function selectMaterial(nextMethod) {
    onSelectStudy({ moduleNumber: module.number, method: nextMethod })
  }

  function closeReader() {
    onSelectStudy(null)
    // The opener stays in the DOM while the reader is open.
    pdfOpener.current?.focus()
  }

  function changePlaybackRate(event) {
    const rate = Number(event.target.value)
    videoRef.current.defaultPlaybackRate = rate
    videoRef.current.playbackRate = rate
    setPlaybackRate(rate)
  }

  const continuation = onContinue && (isCompleted || readingPdf) && (
    <div className="learning-study-completion">
      <button
        className="learning-button"
        aria-disabled={!canContinue}
        onClick={() => {
          if (canContinue) onContinue(method)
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
      {module.videoUrl && module.url && (
        <fieldset className="learning-study-methods">
          <legend>Materiais do módulo {moduleLabel}</legend>
          <div className="learning-study-choices">
            <label className={method === 'pdf' ? 'is-selected' : undefined}>
              <input
                type="radio"
                name={panelId + '-method'}
                value="pdf"
                checked={method === 'pdf'}
                onChange={() => selectMaterial('pdf')}
                aria-controls={panelId + '-pdf'}
              />
              PDF
            </label>
            <label className={method === 'video' ? 'is-selected' : undefined}>
              <input
                type="radio"
                name={panelId + '-method'}
                value="video"
                checked={method === 'video'}
                onChange={() => selectMaterial('video')}
                aria-controls={panelId + '-video'}
              />
              Videoaula
            </label>
          </div>
        </fieldset>
      )}

      {module.url && (
        <div className="learning-study-panel" id={panelId + '-pdf'} hidden={method !== 'pdf'}>
          <button
            type="button"
            className="learning-reader-toggle"
            ref={pdfOpener}
            aria-expanded={readingPdf}
            aria-controls={panelId + '-reader'}
            onClick={readingPdf ? closeReader : () => selectMaterial('pdf')}
          >
            {readingPdf ? 'Fechar PDF' : isCompleted ? 'Revisar PDF' : 'Abrir PDF'}
          </button>
          <div id={panelId + '-reader'}>
            {readingPdf && (
              <Suspense fallback={<p role="status">Abrindo leitor de PDF…</p>}>
                <PdfLessonReader
                  key={studySelection.page ?? 1}
                  url={module.url}
                  title={'PDF do módulo ' + moduleLabel + ' — ' + module.title}
                  initialPage={studySelection.page}
                >
                  {continuation}
                </PdfLessonReader>
              </Suspense>
            )}
          </div>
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
            onPlay={() => {
              if (!selected) selectMaterial('video')
            }}
            onEnded={(event) => {
              if (selected && method === 'video' && event.currentTarget.ended && !isCompleted && onVideoEnded) {
                setVideoEnded(true)
                if (document.fullscreenElement === event.currentTarget) {
                  document.exitFullscreen().catch(() => {})
                }
                if (canContinue) onVideoEnded()
              }
            }}
            onRateChange={(event) => setPlaybackRate(event.currentTarget.playbackRate)}
            onError={() => setVideoFailed(true)}
            playsInline
            preload="none"
          >
            <source src={module.videoUrl} type="video/mp4" onError={() => setVideoFailed(true)} />
            Seu navegador não oferece suporte a este vídeo.
            {module.url ? ' Você pode estudar pelo PDF.' : ''}
          </video>
          {!videoFailed && (
            <label className="learning-playback-rate">
              Velocidade
              <select value={playbackRate} onChange={changePlaybackRate}>
                {!playbackRates.includes(playbackRate) && (
                  <option value={playbackRate}>{playbackRateFormat.format(playbackRate)}×</option>
                )}
                {playbackRates.map((rate) => (
                  <option key={rate} value={rate}>{playbackRateFormat.format(rate)}×</option>
                ))}
              </select>
            </label>
          )}
          {videoFailed && (
            <p className="learning-error" role="alert">
              Não foi possível reproduzir a videoaula.
              {module.url
                ? ' O material também está disponível em PDF.'
                : ' Tente reproduzir novamente mais tarde.'}
            </p>
          )}
          {onVideoEnded && videoEnded && !isCompleted && (
            <div className="learning-study-completion">
              {completing ? (
                <p role="status">Registrando conclusão…</p>
              ) : (
                <button className="learning-button" type="button" disabled={!canContinue} onClick={onVideoEnded}>
                  Salvar conclusão
                </button>
              )}
              {completionError && <p className="learning-error" role="alert">{completionError}</p>}
            </div>
          )}
          {method === 'video' && continuation}
        </div>
      )}

      {method === 'pdf' && !readingPdf && continuation}
    </div>
  )
}
