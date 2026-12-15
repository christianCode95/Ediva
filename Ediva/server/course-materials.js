import { readdir } from 'node:fs/promises'
import { resolve } from 'node:path'
import { courseCatalog } from '../shared/course-catalog.js'

export async function courseMaterialFile(directory, courseId, module, material) {
  const course = courseCatalog.find(item => item.id === courseId)
  if (!course?.folder || !module?.studyRequirements) return null

  const folder = resolve(directory, course.folder)
  if (material === 'video') {
    return module.studyRequirements.videoDuration
      ? resolve(folder, 'VIDEOS', module.number + '.mp4')
      : null
  }

  if (material !== 'pdf' || !module.studyRequirements.pdfPages) return null
  const files = await readdir(folder, { withFileTypes: true })
  const pdf = files.find(entry => entry.isFile() && /\.pdf$/i.test(entry.name)
    && Number(entry.name.match(/Modulo_(\d+)(?:_|\.pdf$)/i)?.[1]) === module.number)
  return pdf ? resolve(folder, pdf.name) : null
}
