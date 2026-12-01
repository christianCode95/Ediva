import { useEffect, useRef, useState } from 'react'
import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist/legacy/build/pdf.mjs'
import workerUrl from 'pdfjs-dist/legacy/build/pdf.worker.min.mjs?url'
import './PdfLessonReader.css'

GlobalWorkerOptions.workerSrc = workerUrl

const zoomLevels = [100, 125, 150, 200]

export default function PdfLessonReader({ url, title, initialPage = 1, onPageRead, firstUnreadPage, children }) {
  const [attempt, setAttempt] = useState(0)
  const [loaded, setLoaded] = useState(null)
  const [selection, setSelection] = useState({ initialPage, number: initialPage })
  const [width, setWidth] = useState(0)
  const [zoom, setZoom] = useState(100)
  const [rendered, setRendered] = useState(null)
  const scrollRef = useRef(null)
  const canvasRef = useRef(null)
  const pageEndRef = useRef(null)
  const pageStatusRef = useRef(null)
  const focusPageStatus = useRef(false)

  const load = loaded?.url === url && loaded.attempt === attempt ? loaded : null
  const pdf = load?.document
  const requestedPage = selection.initialPage === initialPage ? selection.number : initialPage
  const pageNumber = pdf ? Math.min(Math.max(requestedPage, 1), pdf.numPages) : 1
  const page = rendered?.pdf === pdf && rendered?.pageNumber === pageNumber
    && rendered.width === width && rendered.zoom === zoom ? rendered : null

  useEffect(() => {
    let active = true
    const task = getDocument({ url, isEvalSupported: false, useWasm: false })
    task.promise.then(
      (document) => { if (active) setLoaded({ url, attempt, document }) },
      () => { if (active) setLoaded({ url, attempt, failed: true }) },
    )

    return () => {
      active = false
      void task.destroy().catch(() => {})
    }
  }, [url, attempt])

  useEffect(() => {
    const container = scrollRef.current
    const observer = new ResizeObserver(([entry]) => {
      setWidth(Math.floor(entry.contentRect.width))
    })
    observer.observe(container)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!pdf || width < 1) return undefined

    let active = true
    let renderTask
    async function renderPage() {
      const pdfPage = await pdf.getPage(pageNumber)
      if (!active) return

      const naturalSize = pdfPage.getViewport({ scale: 1 })
      const scale = Math.min(width, 1000) / naturalSize.width * zoom / 100
      const viewport = pdfPage.getViewport({ scale })
      const density = Math.min(window.devicePixelRatio || 1, 2, 4096 / Math.max(viewport.width, viewport.height))
      const canvas = canvasRef.current
      canvas.width = Math.floor(viewport.width * density)
      canvas.height = Math.floor(viewport.height * density)
      canvas.style.width = Math.floor(viewport.width) + 'px'
      canvas.style.height = Math.floor(viewport.height) + 'px'
      renderTask = pdfPage.render({ canvas, viewport, transform: [density, 0, 0, density, 0, 0] })
      const textContent = pdfPage.getTextContent().catch(() => null)
      await renderTask.promise
      const content = await textContent
      if (!active) return

      const text = content?.items.map((item) => item.str + (item.hasEOL ? '\n' : ' ')).join('').trim()
      setRendered({ pdf, pageNumber, width, zoom, text })
    }

    renderPage().catch(() => {
      if (active) setRendered({ pdf, pageNumber, width, zoom, failed: true })
    })
    return () => {
      active = false
      renderTask?.cancel()
    }
  }, [pdf, pageNumber, width, zoom])

  const failed = load?.failed || page?.failed
  const loading = !failed && !page
  const lastPage = pageNumber === pdf?.numPages
  const hasPageNavigation = pdf?.numPages > 1

  useEffect(() => {
    if (!onPageRead || !page || failed) return undefined
    const marker = pageEndRef.current
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      onPageRead(pageNumber)
      observer.disconnect()
    })
    observer.observe(marker)
    return () => observer.disconnect()
  }, [page, failed, pageNumber, onPageRead])

  useEffect(() => {
    if (!focusPageStatus.current) return
    focusPageStatus.current = false
    pageStatusRef.current?.focus({ preventScroll: true })
    pageStatusRef.current?.scrollIntoView({ behavior: 'instant', block: 'start' })
  }, [pageNumber])

  function selectPage(number, { fromFooter = false } = {}) {
    focusPageStatus.current = fromFooter
    if (fromFooter) onPageRead?.(pageNumber)
    scrollRef.current.scrollLeft = 0
    setSelection({ initialPage, number })
  }

  return (
    <section className="pdf-lesson-reader" aria-label={'Leitor de PDF — ' + title}>
      {pdf && (
        <div className="pdf-lesson-toolbar">
          <p className="pdf-lesson-page-status" ref={pageStatusRef} role="status" tabIndex={-1}>
            Página {pageNumber} de {pdf.numPages}
          </p>
          <details className="pdf-lesson-options">
            <summary>Opções<span className="sr-only"> de leitura</span></summary>
            <div className="pdf-lesson-options-fields">
              {hasPageNavigation && (
                <label>
                  Ir para a página
                  <select value={pageNumber} onChange={(event) => selectPage(Number(event.target.value))}>
                    {Array.from({ length: pdf.numPages }, (_, index) => (
                      <option key={index + 1} value={index + 1}>{index + 1}</option>
                    ))}
                  </select>
                </label>
              )}
              <label>
                Tamanho da página
                <select value={zoom} onChange={(event) => setZoom(Number(event.target.value))}>
                  {zoomLevels.map((level) => <option key={level} value={level}>{level}%</option>)}
                </select>
              </label>
            </div>
          </details>
        </div>
      )}

      {loading && <p role="status" className="pdf-lesson-status">Carregando página do PDF…</p>}
      {failed && (
        <div className="pdf-lesson-status">
          <p role="alert">Não foi possível abrir esta página do PDF.</p>
          <button type="button" onClick={() => setAttempt((current) => current + 1)}>Tentar novamente</button>
        </div>
      )}
      <div
        className="pdf-lesson-scroll"
        ref={scrollRef}
        tabIndex={page && !failed ? 0 : -1}
        role="region"
        aria-label={'Visualização da página ' + pageNumber}
        aria-busy={loading}
      >
        <canvas ref={canvasRef} hidden={loading || failed} aria-hidden="true" />
      </div>
      {page && !failed && (
        <details key={pageNumber} className="pdf-lesson-transcript">
          <summary>Ler como texto</summary>
          <p>{page.text || 'Esta página não oferece texto selecionável.'}</p>
        </details>
      )}
      {page && !failed && onPageRead && <div className="pdf-lesson-read-marker" ref={pageEndRef} aria-hidden="true" />}
      {page && !failed && (hasPageNavigation || children) && (
        <div className="pdf-lesson-footer">
          {hasPageNavigation && (
            <nav className="pdf-lesson-page-nav" aria-label="Páginas do PDF">
              {pageNumber > 1 && (
                <button
                  type="button"
                  aria-label="Página anterior"
                  onClick={() => selectPage(pageNumber - 1, { fromFooter: true })}
                >
                  Anterior
                </button>
              )}
              {!lastPage && (
                <button className="pdf-lesson-next" type="button" onClick={() => selectPage(pageNumber + 1, { fromFooter: true })}>
                  Próxima página
                </button>
              )}
              {lastPage && firstUnreadPage != null && firstUnreadPage < pageNumber && (
                <button type="button" onClick={() => selectPage(firstUnreadPage, { fromFooter: true })}>
                  Ir à página pendente {firstUnreadPage}
                </button>
              )}
              {!lastPage && onPageRead && firstUnreadPage == null && children && pageNumber + 1 < pdf.numPages && (
                <button type="button" onClick={() => selectPage(pdf.numPages, { fromFooter: true })}>Ir à última página</button>
              )}
            </nav>
          )}
          {lastPage && children}
        </div>
      )}
    </section>
  )
}
