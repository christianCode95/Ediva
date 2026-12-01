export default function CourseModuleCard({
  module,
  isCompleted = false,
  isActive = false,
  isLocked = false,
  status,
  children,
}) {
  return (
    <li
      className={'learning-module' + (isCompleted ? ' is-completed' : '') + (isActive ? ' is-active' : '') + (isLocked ? ' is-locked' : '')}
      id={'module-' + module.number}
    >
      <div className="learning-module-info">
        <span className="learning-module-number" aria-hidden="true">
          {String(module.number).padStart(2, '0')}
        </span>
        <div>
          <h3 id={'module-heading-' + module.number} tabIndex="-1">
            <span className="sr-only">Módulo {module.number} — </span>{module.title}
          </h3>
          {status && <p className="learning-module-status">{status}</p>}
        </div>
      </div>
      {children}
    </li>
  )
}
