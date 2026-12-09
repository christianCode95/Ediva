import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { mkdtemp, rm } from 'node:fs/promises'
import { createServer } from 'node:net'
import { tmpdir } from 'node:os'
import path from 'node:path'
import process from 'node:process'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { studyEvidence } from './study-fixtures.js'

const appDirectory = fileURLToPath(new URL('../', import.meta.url))
const courseId = 'primeiro-emprego'
const coursePath = '/api/courses/' + courseId
const allModules = [1, 2, 3, 4, 5]
const optionKeys = ['A', 'B', 'C', 'D']
const questionCount = 15
const syntheticAnswers = Array(questionCount).fill('A')
const delay = milliseconds => new Promise(resolve => setTimeout(resolve, milliseconds))

async function unusedPort() {
  const probe = createServer()
  await new Promise((resolve, reject) => {
    probe.once('error', reject)
    probe.listen(0, '127.0.0.1', resolve)
  })
  const port = probe.address().port
  await new Promise(resolve => probe.close(resolve))
  return port
}

test('Primeiro Emprego saves progress and certifies a perfect assessment', { timeout: 45000 }, async t => {
  const directory = await mkdtemp(path.join(tmpdir(), 'ediva-course-progress-'))
  const port = await unusedPort()
  const origin = 'http://127.0.0.1:' + port
  let child, childExited, output = '', cookie = '', secondCookie = ''
  let modulesCompletedAt, certificate

  async function stopServer() {
    if (!child) return
    if (child.exitCode === null && child.signalCode === null) child.kill('SIGTERM')
    let timer
    try {
      await Promise.race([
        childExited,
        new Promise((resolve, reject) => {
          timer = setTimeout(() => reject(new Error('Disposable progress server did not stop')), 5000)
        }),
      ])
    } finally {
      clearTimeout(timer)
      child = null
    }
  }

  t.after(async () => {
    await stopServer()
    const resolved = path.resolve(directory)
    assert.equal(path.dirname(resolved), path.resolve(tmpdir()))
    assert.ok(path.basename(resolved).startsWith('ediva-course-progress-'))
    await rm(resolved, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 })
  })

  async function startServer() {
    output = ''
    child = spawn(process.execPath, ['server/index.js'], {
      cwd: appDirectory,
      env: {
        ...process.env,
        NODE_ENV: 'development',
        HOST: '127.0.0.1',
        PORT: String(port),
        EDIVA_DB_PATH: path.join(directory, 'accounts.sqlite'),
        EDIVA_ALLOWED_ORIGINS: origin,
        EDIVA_COURSE_ANSWER_KEYS_JSON: JSON.stringify({ 'primeiro-emprego': syntheticAnswers }),
        EDIVA_COURSE_ANSWER_KEYS_PATH: path.join(directory, 'missing-keys.json'),
      },
      windowsHide: true,
      stdio: ['ignore', 'pipe', 'pipe'],
    })
    childExited = new Promise((resolve, reject) => {
      child.once('exit', resolve)
      child.once('error', reject)
    })
    child.stdout.on('data', chunk => { output = (output + chunk).slice(-3000) })
    child.stderr.on('data', chunk => { output = (output + chunk).slice(-3000) })
    for (let attempt = 0; attempt < 100; attempt++) {
      if (child.exitCode !== null || child.signalCode !== null) throw new Error('Disposable progress server failed: ' + output)
      try {
        const response = await fetch(origin + '/api/health', { signal: AbortSignal.timeout(500) })
        if (response.ok) return
      } catch {
        // The server may still be starting.
      }
      await delay(50)
    }
    throw new Error('Disposable progress server did not become ready: ' + output)
  }

  async function request(route, { method = 'GET', body, session = cookie, requestOrigin = origin } = {}) {
    const response = await fetch(origin + route, {
      method,
      headers: { Origin: requestOrigin, 'Content-Type': 'application/json', ...(session ? { Cookie: session } : {}) },
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
      signal: AbortSignal.timeout(5000),
    })
    return { status: response.status, body: await response.json(), headers: response.headers }
  }

  const complete = (number, options = {}) => request(coursePath + '/modules/' + number + '/complete', {
    method: 'POST', body: studyEvidence(courseId, number), ...options,
  })
  const assess = (answers, options = {}) => request(coursePath + '/assessment', { method: 'POST', body: { answers }, ...options })
  await startServer()

  await t.test('requires a student session for progress and the assessment', async () => {
    assert.equal((await request(coursePath)).status, 401)
    assert.equal((await complete(1)).status, 401)
    assert.equal((await assess(syntheticAnswers)).status, 401)
    const registration = await request('/api/auth/register', {
      method: 'POST',
      body: { name: 'Course progress student', email: 'progress-student@example.test', password: 'Disposable progress password 123!' },
    })
    assert.equal(registration.status, 201)
    cookie = registration.headers.get('set-cookie').split(';')[0]
  })

  await t.test('returns three questions per module without revealing the answer key', async () => {
    const result = await request(coursePath)
    assert.equal(result.status, 200)
    const { course, progress } = result.body
    assert.equal(course.id, 'primeiro-emprego')
    assert.equal(course.title, 'Primeiro Emprego')
    assert.equal(course.hasAssessment, true)
    assert.deepEqual(course.modules.map(module => module.number), allModules)
    assert.equal(course.questions.length, questionCount)
    for (const module of course.modules) {
      const moduleQuestions = course.questions.filter(question => question.moduleNumber === module.number)
      assert.ok(module.title.trim())
      assert.equal(moduleQuestions.length, 3)
      for (const question of moduleQuestions) {
        assert.deepEqual(Object.keys(question).sort(), ['category', 'moduleNumber', 'moduleTitle', 'options', 'text'])
        assert.equal(question.moduleTitle, module.title)
        assert.ok(question.text.trim())
        assert.deepEqual(question.options.map(option => option.key), optionKeys)
        for (const option of question.options) {
          assert.deepEqual(Object.keys(option).sort(), ['key', 'text'])
          assert.ok(option.text.trim())
        }
      }
    }
    assert.deepEqual(progress.completedModules, [])
    assert.equal(progress.modulesCompletedAt, null)
    assert.equal(progress.assessment, null)
    assert.equal((await assess(syntheticAnswers)).status, 409)
    for (const unknown of ['constructor', 'unknown-course', 'informatica-basica']) {
      assert.equal((await request('/api/courses/' + unknown)).status, 404)
    }
  })

  await t.test('rejects invalid bounds and foreign-origin writes without saving progress', async () => {
    assert.equal((await complete(0)).status, 400)
    assert.equal((await complete(6)).status, 400)
    assert.equal((await complete(1, { requestOrigin: 'https://unrelated.example.test' })).status, 403)
    assert.deepEqual((await request(coursePath)).body.progress.completedModules, [])
  })

  await t.test('requires every PDF page and reaching the end of the video', async () => {
    const evidence = studyEvidence(courseId, 1)
    const duration = evidence.videoEndPosition
    assert.equal((await complete(1, { body: {} })).status, 409)
    assert.equal((await complete(1, { body: { ...evidence, pdfPages: evidence.pdfPages.slice(1) } })).status, 409)
    assert.equal((await complete(1, { body: { pdfPages: evidence.pdfPages } })).status, 409)
    assert.equal((await complete(1, { body: { ...evidence, videoEndPosition: duration / 2 } })).status, 409)
    assert.equal((await complete(1, { body: { ...evidence, videoEndPosition: duration * 2 } })).status, 409)
    assert.deepEqual((await request(coursePath)).body.progress.completedModules, [])
  })

  await t.test('accepts a video seek to the end and unlocks grading after sequential completion', async () => {
    assert.equal((await complete(5)).status, 409)
    for (const number of allModules) {
      const { pdfPages, videoEndPosition } = studyEvidence(courseId, number)
      const body = number === 1
        ? { pdfPages, videoRanges: [[videoEndPosition / 2, videoEndPosition]] }
        : { pdfPages, videoEndPosition }
      const result = await complete(number, { body })
      assert.equal(result.status, 200, 'module ' + number)
      assert.deepEqual(result.body.completedModules, allModules.slice(0, number))
      if (number < 5) assert.equal(result.body.modulesCompletedAt, null)
      if (number === 4) assert.equal((await assess(syntheticAnswers)).status, 409)
    }
    const saved = (await request(coursePath)).body.progress
    assert.deepEqual(saved.completedModules, allModules)
    assert.ok(Number.isSafeInteger(saved.modulesCompletedAt) && saved.modulesCompletedAt > 0)
    assert.equal(saved.assessment, null)
    modulesCompletedAt = saved.modulesCompletedAt
    const repeated = await complete(5, { body: {} })
    assert.equal(repeated.status, 200)
    assert.deepEqual(repeated.body.completedModules, allModules)
    assert.equal(repeated.body.modulesCompletedAt, modulesCompletedAt)
  })

  await t.test('requires all answers and points to the module of a missed question', async () => {
    assert.equal((await assess([])).status, 400)
    assert.equal((await request(coursePath)).body.progress.assessment, null)
    const answers = [...syntheticAnswers]
    answers[9] = 'B'
    const result = await assess(answers)
    assert.equal(result.status, 200)
    assert.deepEqual(result.body, {
      passed: false, score: 14, total: questionCount, failedModules: [4], completedAt: null, certificateId: null,
    })
    assert.deepEqual((await request(coursePath)).body.progress.assessment, {
      attempts: 1, score: 14, failedModules: [4], completedAt: null, certificateId: null,
    })
  })

  await t.test('issues a certificate after a perfect retry and keeps it on further submissions', async () => {
    const result = await assess(syntheticAnswers)
    assert.equal(result.status, 200)
    const { completedAt, certificateId } = result.body
    assert.ok(Number.isSafeInteger(completedAt) && completedAt > 0)
    assert.match(certificateId, /^[a-f\d]{8}-[a-f\d]{4}-4[a-f\d]{3}-[89ab][a-f\d]{3}-[a-f\d]{12}$/i)
    assert.deepEqual(result.body, {
      passed: true, score: questionCount, total: questionCount, failedModules: [], completedAt, certificateId,
    })
    certificate = { attempts: 2, score: questionCount, failedModules: [], completedAt, certificateId }
    assert.equal((await assess(syntheticAnswers)).status, 409)
    assert.deepEqual((await request(coursePath)).body.progress.assessment, certificate)
  })

  await t.test('keeps other courses and their assessments independent', async () => {
    for (const [id, count] of Object.entries({ adm: 90, rh: 30, 'auxiliar-financeiro': 30, 'inteligencia-artificial': 25, 'aprender-a-aprender': 15, 'psicologia-no-trabalho': 15, 'marketing-digital': 50, 'atendimento-ao-cliente': 50, politica: 25 })) {
      const assessed = await request('/api/courses/' + id)
      assert.equal(assessed.status, 200)
      assert.equal(assessed.body.course.hasAssessment, true)
      assert.equal(assessed.body.course.questions.length, count)
      assert.deepEqual(assessed.body.progress.completedModules, [])
      assert.equal(assessed.body.progress.assessment, null)
    }
  })

  await t.test('keeps another student and their progress independent', async () => {
    const registration = await request('/api/auth/register', {
      method: 'POST', session: '',
      body: { name: 'Another progress student', email: 'another-progress-student@example.test', password: 'Another disposable progress password 123!' },
    })
    assert.equal(registration.status, 201)
    secondCookie = registration.headers.get('set-cookie').split(';')[0]
    const second = await request(coursePath, { session: secondCookie })
    assert.equal(second.status, 200)
    assert.deepEqual(second.body.progress.completedModules, [])
    assert.equal(second.body.progress.assessment, null)
    assert.equal((await complete(2, { session: secondCookie })).status, 409)
    assert.equal((await complete(1, { session: secondCookie })).status, 200)
    assert.equal((await assess(syntheticAnswers, { session: secondCookie })).status, 409)
    assert.deepEqual((await request(coursePath)).body.progress.completedModules, allModules)
  })

  await t.test('retains both sessions, their progress and the certificate after restarting the server', async () => {
    await stopServer()
    await startServer()
    const first = await request(coursePath)
    assert.equal(first.status, 200)
    assert.deepEqual(first.body.progress.completedModules, allModules)
    assert.equal(first.body.progress.modulesCompletedAt, modulesCompletedAt)
    assert.deepEqual(first.body.progress.assessment, certificate)
    const second = await request(coursePath, { session: secondCookie })
    assert.equal(second.status, 200)
    assert.deepEqual(second.body.progress.completedModules, [1])
    assert.equal(second.body.progress.modulesCompletedAt, null)
    assert.equal(second.body.progress.assessment, null)
  })
})
