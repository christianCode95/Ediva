import materialRequirements from '../shared/course-material-requirements.json'

export function modulesInCourse(courseId, titles) {
  return titles.map((title, index) => {
    const number = index + 1
    const path = `/api/courses/${courseId}/modules/${number}/`
    const requirements = materialRequirements[courseId]?.[index]
    return {
      number,
      title,
      url: requirements?.pdfPages ? path + 'pdf' : undefined,
      videoUrl: requirements?.videoDuration ? path + 'video' : undefined,
    }
  })
}
