import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { createHash, randomBytes, randomUUID } from 'node:crypto'
import { existsSync } from 'node:fs'
import { mkdtemp, rm } from 'node:fs/promises'
import { createServer } from 'node:net'
import { tmpdir } from 'node:os'
import path from 'node:path'
import process from 'node:process'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import Database from 'better-sqlite3'
import { studyEvidence } from './study-fixtures.js'

const appDirectory = fileURLToPath(new URL('../', import.meta.url))
const delay = milliseconds => new Promise(resolve => setTimeout(resolve, milliseconds))

async function freePort() {
  const probe = createServer()
  await new Promise((resolve, reject) => {
    probe.once('error', reject)
    probe.listen(0, '127.0.0.1', resolve)
  })
  const port = probe.address().port
  await new Promise(resolve => probe.close(resolve))
  return port
}

async function startProductionServer(t, { explicitOrigin = '', renderURL = '' } = {}) {
  const directory = await mkdtemp(path.join(tmpdir(), 'ediva-render-origin-'))
  const port = await freePort()
  const origin = 'http://127.0.0.1:' + port
  const databasePath = path.join(directory, 'accounts.sqlite')
  let output = ''
  const child = spawn(process.execPath, ['server/index.js'], {
    cwd: appDirectory,
    env: {
      ...process.env,
      NODE_ENV: 'production', HOST: '127.0.0.1', PORT: String(port),
      EDIVA_DB_PATH: databasePath,
      EDIVA_ALLOWED_ORIGINS: explicitOrigin,
      RENDER_EXTERNAL_URL: renderURL,
    },
    windowsHide: true,
    stdio: ['ignore', 'pipe', 'pipe'],
  })
  const exited = new Promise((resolve, reject) => {
    child.once('exit', resolve)
    child.once('error', reject)
  })
  child.stdout.on('data', chunk => { output = (output + chunk).slice(-3000) })
  child.stderr.on('data', chunk => { output = (output + chunk).slice(-3000) })
  t.after(async () => {
    if (child.exitCode === null && child.signalCode === null) child.kill('SIGTERM')
    let timeout
    try {
      await Promise.race([exited, new Promise((resolve, reject) => {
        timeout = setTimeout(() => reject(new Error('Test server did not stop')), 5000)
      })])
    } finally {
      clearTimeout(timeout)
      const resolved = path.resolve(directory)
      assert.equal(path.dirname(resolved), path.resolve(tmpdir()))
      assert.ok(path.basename(resolved).startsWith('ediva-render-origin-'))
      await rm(resolved, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 })
    }
  })
  for (let attempt = 0; attempt < 100; attempt++) {
    if (child.exitCode !== null || child.signalCode !== null) {
      return { child, origin, failedOutput: output }
    }
    try {
      const response = await fetch(origin + '/api/health', { signal: AbortSignal.timeout(500) })
      if (response.ok) return { child, origin, databasePath }
    } catch {
      // The server may still be starting.
    }
    await delay(50)
  }
  throw new Error('Test server did not become ready: ' + output)
}

async function registrationStatus(server, requestOrigin) {
  const response = await fetch(server.origin + '/api/auth/register', {
    method: 'POST',
    headers: { Origin: requestOrigin, 'Content-Type': 'application/json' },
    body: '{}',
    signal: AbortSignal.timeout(5000),
  })
  await response.arrayBuffer()
  return response.status
}

test('production uses the Render service origin without enabling cross-origin account requests', { timeout: 15000 }, async t => {
  const server = await startProductionServer(t, { renderURL: 'https://students.onrender.com' })
  assert.equal(server.failedOutput, undefined)
  assert.equal(await registrationStatus(server, 'https://students.onrender.com'), 400, 'Allowed origin reaches field validation')
  assert.equal(await registrationStatus(server, 'https://christiancode95.github.io'), 403)
})

test('an explicit production allowlist takes priority over the Render URL', { timeout: 15000 }, async t => {
  const server = await startProductionServer(t, {
    explicitOrigin: 'https://students.example.test', renderURL: 'https://students.onrender.com',
  })
  assert.equal(server.failedOutput, undefined)
  assert.equal(await registrationStatus(server, 'https://students.example.test'), 400)
  assert.equal(await registrationStatus(server, 'https://students.onrender.com'), 403)
})

test('production still refuses to start without any allowed origin', { timeout: 15000 }, async t => {
  const server = await startProductionServer(t)
  assert.equal(server.child.exitCode, 1)
  assert.match(server.failedOutput, /Configure EDIVA_ALLOWED_ORIGINS/)
})

test('the public guide supports seeking without a student session in production', {
  timeout: 15000,
  skip: !existsSync(path.join(appDirectory, 'dist', 'como-funciona.mp4')) && 'Run npm run build to test the public video',
}, async t => {
  const server = await startProductionServer(t, { renderURL: 'https://students.onrender.com' })
  const url = server.origin + '/como-funciona.mp4'
  const head = await fetch(url, { method: 'HEAD' })
  assert.equal(head.status, 200)
  assert.equal(head.headers.get('content-type'), 'video/mp4')
  assert.equal(head.headers.get('accept-ranges'), 'bytes')
  const size = Number(head.headers.get('content-length'))
  assert.ok(size > 64)
  const range = await fetch(url, { headers: { Range: 'bytes=32-63' } })
  assert.equal(range.status, 206)
  assert.equal(range.headers.get('content-range'), 'bytes 32-63/' + size)
  assert.equal((await range.arrayBuffer()).byteLength, 32)

  const captions = await fetch(server.origin + '/como-funciona.vtt')
  assert.equal(captions.status, 200)
  assert.match(captions.headers.get('content-type'), /^text\/vtt/)
  assert.match(await captions.text(), /^WEBVTT\s+00:00:00\.000 --> /)
})

test('production protects paid study files and lets authenticated students open free study files', { timeout: 15000 }, async t => {
  const renderURL = 'https://students.onrender.com'
  const server = await startProductionServer(t, { renderURL })
  const freePdf = '/api/courses/redacao-na-pratica/modules/1/pdf'
  const paidCourse = '/api/courses/adm'
  const config = await (await fetch(server.origin + '/api/payments/config')).json()
  assert.equal(config.enforcementEnabled, true)
  assert.equal((await fetch(server.origin + freePdf)).status, 401)

  const database = new Database(server.databasePath)
  const userId = randomUUID()
  const token = randomBytes(32).toString('base64url')
  const now = Date.now()
  try {
    database.prepare(`INSERT INTO users (id, name, email, password_hash, created_at, email_verified_at)
      VALUES (?, ?, ?, ?, ?, ?)`).run(userId, 'Estudante de teste', 'test@example.test', 'unused', now, now)
    const digest = createHash('sha256').update(token).digest('hex')
    database.prepare('INSERT INTO sessions (token_hash, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)')
      .run(digest, userId, now + 60_000, now)
  } finally {
    database.close()
  }

  const student = { Cookie: 'ediva_session=' + token }
  const blocked = await fetch(server.origin + paidCourse, { headers: student })
  assert.equal(blocked.status, 402)
  assert.equal((await blocked.json()).paymentRequired, true)
  assert.equal((await fetch(server.origin + paidCourse + '/modules/1/pdf', { headers: student })).status, 402)
  assert.equal((await fetch(server.origin + paidCourse + '/modules/1/video', { headers: student })).status, 402)
  const pdf = await fetch(server.origin + freePdf, { method: 'HEAD', headers: student })
  assert.equal(pdf.status, 200)
  assert.equal(pdf.headers.get('content-type'), 'application/pdf')
  assert.equal(pdf.headers.get('cache-control'), 'private, no-store')
  const video = await fetch(server.origin + '/api/courses/redacao-na-pratica/modules/1/video', {
    headers: { ...student, Range: 'bytes=0-31' },
  })
  assert.equal(video.status, 206)
  assert.match(video.headers.get('content-range'), /^bytes 0-31\/\d+$/)
  assert.equal((await video.arrayBuffer()).byteLength, 32)

  for (const [id, hasVideos] of [
    ['inclusao-na-educacao-infantil', true],
    ['projetos-de-aula-na-educacao-infantil', false],
  ]) {
    await t.test(id + ' saves free study progress without issuing a certificate', async () => {
      const url = server.origin + '/api/courses/' + id
      const post = (route, body) => fetch(url + route, {
        method: 'POST',
        headers: { ...student, Origin: renderURL, 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      const response = await fetch(url, { headers: student })
      assert.equal(response.status, 200)
      const { course } = await response.json()
      assert.equal(course.hasAssessment, false)
      assert.deepEqual(course.modules.map(module => module.number), [1, 2, 3, 4, 5])
      assert.equal((await post('/modules/2/complete', studyEvidence(id, 2))).status, 409)
      const head = { method: 'HEAD', headers: student }
      for (const { number } of course.modules) {
        const route = '/modules/' + number
        assert.equal((await fetch(url + route + '/pdf', head)).status, 200)
        assert.equal((await fetch(url + route + '/video', head)).status, hasVideos ? 200 : 404)
        const { pdfPages, videoEndPosition } = studyEvidence(id, number)
        const complete = evidence => post(route + '/complete', evidence)
        assert.equal((await complete({ pdfPages: pdfPages.slice(1), videoEndPosition })).status, 409)
        if (hasVideos) assert.equal((await complete({ pdfPages })).status, 409)
        assert.equal((await complete(hasVideos ? { pdfPages, videoEndPosition } : { pdfPages })).status, 200)
      }
      const { progress } = await (await fetch(url, { headers: student })).json()
      assert.deepEqual(progress.completedModules, [1, 2, 3, 4, 5])
      assert.ok(progress.modulesCompletedAt)
      assert.equal(progress.assessment, null)
      assert.equal((await post('/assessment', { answers: [] })).status, 404)
      assert.equal((await fetch(url + '/certificate', { headers: student })).status, 403)
    })
  }
})
