import { courseCatalog } from './course-catalog.js'
import { COMBO_COURSE_COUNT } from './course-pricing.js'

const courseIds = new Set(courseCatalog.filter(course => course.id && course.moduleTitles?.length).map(course => course.id))
const learningPaths = new Set([...courseIds].map(id => '/estudar/' + id))

export function accountReturnPath(requested) {
  if (learningPaths.has(requested)) return requested
  if (typeof requested !== 'string' || !requested.startsWith('/comprar?')) return '/conta'

  const query = new URLSearchParams(requested.slice('/comprar?'.length))
  if (query.size !== 1) return '/conta'
  const courseId = query.get('curso')
  const orderId = query.get('pedido')
  if (courseIds.has(courseId)) return '/comprar?curso=' + courseId
  if (query.get('combo') === String(COMBO_COURSE_COUNT)) return '/comprar?combo=' + COMBO_COURSE_COUNT
  if (orderId && /^[a-f\d]{8}(?:-[a-f\d]{4}){3}-[a-f\d]{12}$/i.test(orderId)) return '/comprar?pedido=' + orderId
  return '/conta'
}
