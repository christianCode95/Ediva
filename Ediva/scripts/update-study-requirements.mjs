import { open, readFile, readdir, writeFile } from 'node:fs/promises'
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs'
import { courseCatalog } from '../shared/course-catalog.js'

const materialsDirectory = new URL('../src/Cursos/', import.meta.url)
const manifestPath = new URL('../shared/course-material-requirements.json', import.meta.url)

async function countPdfPages(path) {
  const task = getDocument({
    data: new Uint8Array(await readFile(path)),
    isEvalSupported: false,
    useWasm: false,
  })
  try {
    return (await task.promise).numPages
  } finally {
    await task.destroy()
  }
}

async function findMp4Box(file, type, start, end) {
  const header = Buffer.alloc(16)

  for (let offset = start; offset + 8 <= end;) {
    const { bytesRead } = await file.read(header, 0, Math.min(header.length, end - offset), offset)
    if (bytesRead < 8) break

    let size = header.readUInt32BE(0)
    let headerSize = 8
    if (size === 1) {
      if (bytesRead < 16) break
      size = Number(header.readBigUInt64BE(8))
      headerSize = 16
    } else if (size === 0) {
      size = end - offset
    }

    if (!Number.isSafeInteger(size) || size < headerSize || size > end - offset) break
    if (header.toString('ascii', 4, 8) === type) {
      return { start: offset + headerSize, end: offset + size }
    }
    offset += size
  }

  throw new Error('Caixa MP4 ausente ou inválida: ' + type)
}

async function readVideoDuration(path) {
  const file = await open(path).catch((error) => {
    if (error.code === 'ENOENT') return null
    throw error
  })
  if (!file) return null

  try {
    // The movie header contains a duration and a timescale. Skip the media data.
    const movie = await findMp4Box(file, 'moov', 0, (await file.stat()).size)
    const movieHeader = await findMp4Box(file, 'mvhd', movie.start, movie.end)
    const data = Buffer.alloc(32)
    const length = Math.min(data.length, movieHeader.end - movieHeader.start)
    const { bytesRead } = await file.read(data, 0, length, movieHeader.start)
    let duration
    if (data[0] === 0 && bytesRead >= 20) {
      duration = data.readUInt32BE(16) / data.readUInt32BE(12)
    } else if (data[0] === 1 && bytesRead >= 32) {
      duration = Number(data.readBigUInt64BE(24)) / data.readUInt32BE(20)
    }
    if (!Number.isFinite(duration) || duration <= 0) throw new Error('Duração MP4 inválida')
    return duration
  } catch (error) {
    throw new Error('Não foi possível ler a duração de ' + decodeURIComponent(path.pathname), { cause: error })
  } finally {
    await file.close()
  }
}

const requirements = {}
for (const { id, folder, moduleTitles, videoPendingModules = [] } of courseCatalog) {
  if (!id || !folder || !moduleTitles.length) continue
  const courseDirectory = new URL(encodeURIComponent(folder) + '/', materialsDirectory)
  const pdfsByModule = new Map()
  for (const entry of await readdir(courseDirectory, { withFileTypes: true })) {
    const number = Number(entry.name.match(/Modulo_(\d+)(?:_|\.pdf$)/i)?.[1])
    if (!entry.isFile() || !/\.pdf$/i.test(entry.name) || !number) continue
    if (pdfsByModule.has(number)) throw new Error('Mais de um PDF em ' + id + ', módulo ' + number)
    pdfsByModule.set(number, entry.name)
  }

  const modules = []
  for (let number = 1; number <= moduleTitles.length; number++) {
    const file = pdfsByModule.get(number)
    if (!file) throw new Error('PDF ausente em ' + id + ', módulo ' + number)
    const pdfPages = await countPdfPages(new URL(encodeURIComponent(file), courseDirectory))
    const videoDuration = videoPendingModules.includes(number)
      ? null
      : await readVideoDuration(new URL('VIDEOS/' + number + '.mp4', courseDirectory))
    modules.push({ pdfPages, videoDuration })
  }
  requirements[id] = modules
}

await writeFile(manifestPath, JSON.stringify(requirements, null, 2) + '\n')
