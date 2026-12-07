import { useEffect } from 'react'
import { appLink, assetLink } from './site-links.js'
import './CourseLearningPage.css'

export default function CourseStudyLayout({ course, intro, children }) {
  useEffect(() => {
    const previousTitle = document.title
    document.title = course.title + ' | EDIVA'
    return () => { document.title = previousTitle }
  }, [course.title])

  return (
    <main className="learning-page">
      <a className="learning-skip-link" href="#learning-main">Pular para o conteúdo do curso</a>
      <header className="learning-header">
        <a className="learning-brand" href={appLink('/')} aria-label="EDIVA, página inicial">
          <img src={assetLink('/favicon.png')} alt="" width="46" height="46" />
          <span>EDIVA</span>
        </a>
        <nav aria-label="Navegação da área de estudos">
          <a href={appLink('/conta')}>Minha conta</a>
          <a href={appLink('/cursos')}>Todos os cursos</a>
        </nav>
      </header>

      <section className="learning-content" id="learning-main" aria-labelledby="course-title" tabIndex="-1">
        <div className="learning-course-hero">
          {course.image && <img src={assetLink(course.image)} alt="" width="72" height="72" />}
          <div>
            <p className="learning-eyebrow">Área de estudos</p>
            <h1 id="course-title">{course.title}</h1>
            {course.description && <p className="learning-course-description">{course.description}</p>}
          </div>
        </div>
        {intro && <p className="learning-intro">{intro}</p>}
        {children}
      </section>
    </main>
  )
}
