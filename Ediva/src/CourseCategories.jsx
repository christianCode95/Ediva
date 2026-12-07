import { courseCategories } from './course-categories.js'
import { appLink } from './site-links.js'
import './CourseCategories.css'

const iconPaths = {
  violet: 'M4 11h24v15H4zM11 11V7a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v4M4 14l12 6 12-6M14 18h4v4h-4z',
  pink: 'M6 17v-3a10 10 0 0 1 20 0v3M6 16h3v8H6a3 3 0 0 1-3-3v-2a3 3 0 0 1 3-3ZM23 16h3a3 3 0 0 1 3 3v2a3 3 0 0 1-3 3h-3zM25 24v1a3 3 0 0 1-3 3h-4',
  orange: 'm5 12 6-2 13-6v20l-13-6-6-2a2 2 0 0 1 0-4Zm6-2v8m1 0 3 9h-5l-3-10m20-4h2m-3-5 2-1m-2 11 2 1',
  blue: 'M6 6h20v15H6zM6 21l-4 5h28l-4-5M13 23h6',
  green: 'M2 12 16 6l14 6-14 6zM8 15v8a15 15 0 0 0 16 0v-8m4-2v10',
  purple: 'M14 8c0-2 3-4 7-4s7 2 7 4-3 4-7 4-7-2-7-4Zm14 0v6c0 2-3 4-7 4m7-4v6c0 2-3 4-7 4M4 16c0-2 3-4 7-4s7 2 7 4-3 4-7 4-7-2-7-4Zm0 0v8c0 2 3 4 7 4s7-2 7-4v-8m-14 4c0 2 3 4 7 4s7-2 7-4',
  rose: 'M11 11a5 5 0 1 0 10 0 5 5 0 0 0-10 0Zm-3 16v-3a8 8 0 0 1 16 0v3zM7 14a3 3 0 1 0 0-6m18 6a3 3 0 1 0 0-6M6 18a5 5 0 0 0-4 5v2h3m21-7a5 5 0 0 1 4 5v2h-3',
  sky: 'm6 15 4-5a2 2 0 0 1 3 2l-2 4 7-8a2 2 0 0 1 3 2l-5 6 5-3a2 2 0 0 1 2 3l-8 6 3-1a2 2 0 0 1 1 4l-5 2a6 6 0 0 1-7-1l-3-3a3 3 0 0 1 0-4Zm17-8 2-2m0 6 4-1m-6 9 4 3m-5 1 2 4',
}

function CategoryIcon({ tone }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={iconPaths[tone]} />
    </svg>
  )
}

export default function CourseCategories({ courses }) {
  const titlesById = new Map(courses.map(course => [course.id, course.title]))

  return (
    <section className="course-categories" id="categorias" aria-labelledby="course-categories-title">
      <div className="section-heading">
        <div>
          <h2 id="course-categories-title">Cursos por <span>Área de Conhecimento</span></h2>
          <p>Escolha a área que combina com seus objetivos e encontre seu próximo curso.</p>
        </div>
      </div>
      <div className="category-grid">
        {courseCategories.map(category => {
          const titles = category.courseIds.map(id => titlesById.get(id)).filter(Boolean)
          const count = titles.length

          return (
            <article key={category.id} className={`category-card category-card--${category.tone}`} aria-labelledby={`category-${category.id}`}>
              <header className="category-card-heading">
                <CategoryIcon tone={category.tone} />
                <h3 id={`category-${category.id}`}>{category.title}</h3>
                <span className="category-card-count">{count ? count + (count === 1 ? ' curso' : ' cursos') : 'Em breve'}</span>
              </header>
              <div className="category-card-body">
                <ul>
                  {titles.map(title => <li key={title}>{title}</li>)}
                  {category.upcoming.map(title => (
                    <li key={title}>
                      {title}{count > 0 && <span className="category-upcoming">Em breve</span>}
                    </li>
                  ))}
                </ul>
                <a className="category-card-link" href={appLink('/cursos?area=' + category.id)}>
                  {count ? 'Ver cursos' : 'Ver área'}<span className="sr-only"> em {category.title}</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
