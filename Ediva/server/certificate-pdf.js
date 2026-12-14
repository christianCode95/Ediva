import fontkit from '@pdf-lib/fontkit'
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib'
import { readFile } from 'node:fs/promises'

const templateDirectory = new URL('./certificate-templates/', import.meta.url)
const templateCourses = new Set([
  'auxiliar-financeiro',
  'cultura-brasileira',
  'empreendedorismo-e-mei',
  'marketing-digital',
  'politica',
  'redacao-na-pratica',
  'secretaria-escolar',
])
const nameFontBytes = await readFile(new URL('NotoSans-Bold.ttf', templateDirectory))
const nameFont = fontkit.create(nameFontBytes)
const completionDate = new Intl.DateTimeFormat('pt-BR', {
  dateStyle: 'short',
  timeZone: 'America/Sao_Paulo',
})
const ink = rgb(0.086, 0.165, 0.329)

export function canUseCertificateTemplate(courseId, studentName) {
  return templateCourses.has(courseId) && [...studentName.normalize('NFC')]
    .every(character => nameFont.hasGlyphForCodePoint(character.codePointAt(0)))
}

export async function createCertificatePdf(courseId, studentName, { completed_at, certificate_id }) {
  const templateBytes = await readFile(new URL(courseId + '.pdf', templateDirectory))
  const document = await PDFDocument.load(templateBytes, { updateMetadata: false })
  const page = document.getPage(0)
  const form = document.getForm()
  const field = form.getTextField('nome')
  const { x, y, width, height } = field.acroField.getWidgets()[0].getRectangle()
  form.removeField(field)

  document.registerFontkit(fontkit)
  const font = await document.embedFont(nameFontBytes, { subset: true })
  const name = studentName.normalize('NFC')
  const maxSize = 24
  const size = Math.min(maxSize, maxSize * (width - 18) / font.widthOfTextAtSize(name, maxSize))
  page.drawText(name, {
    x: x + (width - font.widthOfTextAtSize(name, size)) / 2,
    y: y + (height - size) / 2 + size * .15,
    font,
    size,
    color: ink,
  })

  const details = `Conclusão em ${completionDate.format(completed_at)} · Certificado ${certificate_id}`
  const detailsFont = await document.embedFont(StandardFonts.Helvetica)
  const detailsSize = 8.5
  page.drawText(details, {
    x: (page.getWidth() - detailsFont.widthOfTextAtSize(details, detailsSize)) / 2,
    y: 115,
    font: detailsFont,
    size: detailsSize,
    color: ink,
  })

  return document.save()
}
