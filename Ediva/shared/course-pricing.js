export const COURSE_PRICE_CENTS = 4_990
export const COMBO_PRICE_CENTS = 11_990
export const COMBO_COURSE_COUNT = 3

const realFormatter = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

export function getCoursePrice(course) {
  if (course?.workloadHours === 20) return 0
  if (course?.workloadHours === 40) return COURSE_PRICE_CENTS
  return null
}

export function formatBRL(cents) {
  return realFormatter.format(cents / 100)
}
