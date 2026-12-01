import materialRequirements from '../shared/course-material-requirements.json' with { type: 'json' }

export function studyEvidence(courseId, moduleNumber) {
  const requirements = materialRequirements[courseId]?.[moduleNumber - 1]
  if (!requirements) return {}

  return {
    pdfPages: Array.from({ length: requirements.pdfPages }, (_, index) => index + 1),
    videoRanges: requirements.videoDuration === null ? [] : [[0, requirements.videoDuration]],
  }
}
