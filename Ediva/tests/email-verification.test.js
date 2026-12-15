import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { mkdtemp, rm } from 'node:fs/promises'
import { createServer } from 'node:net'
import { tmpdir } from 'node:os'
import { basename, dirname, join, resolve } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import Database from 'better-sqlite3'

const appDirectory = fileURLToPath(new URL('../', import.meta.url))
const publicOrigin = 'https://students.example.test'
const studentName = 'Estudante EDIVA'
const password = 'Senha-de-teste-verificada!2026'
const email = 'estudante@example.test'
const otherEmail = 'outra-estudante@example.test'

async function listen(server) {
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  return server.address().port
}

async function useFakeSmtp(t) {
  const inbox = []
  const smtp = createServer((socket) => {
    socket.setEncoding('utf8')
    socket.write('220 smtp.example.test ESMTP\r\n')
    let buffer = ''
    let message = null
    socket.on('data', (chunk) => {
      buffer += chunk
      let endOfLine
      while ((endOfLine = buffer.indexOf('\r\n')) !== -1) {
        const line = buffer.slice(0, endOfLine)
        buffer = buffer.slice(endOfLine + 2)
        if (message !== null) {
          if (line === '.') {
            inbox.push(message)
            message = null
            socket.write('250 Message stored\r\n')
          } else {
            message += line + '\r\n'
          }
          continue
        }
        if (/^(EHLO|HELO|MAIL FROM:|RCPT TO:)/i.test(line)) {
          socket.write('250 smtp.example.test\r\n')
        } else if (line === 'DATA') {
          message = ''
          socket.write('354 End with dot\r\n')
        } else if (line === 'QUIT') {
          socket.end('221 Goodbye\r\n')
        } else {
          socket.write('502 Unsupported command\r\n')
        }
      }
    })
  })
  const port = await listen(smtp)
  t.after(() => new Promise(resolve => smtp.close(resolve)))
  return { port, inbox }
}

async function makeDatabasePath(t) {
  const directory = await mkdtemp(join(tmpdir(), 'ediva-email-verification-'))
  t.after(() => {
    const resolved = resolve(directory)
    assert.equal(dirname(resolved), resolve(tmpdir()))
    assert.ok(basename(resolved).startsWith('ediva-email-verification-'))
    return rm(resolved, { recursive: true, force: true, maxRetries: 4, retryDelay: 100 })
  })
  return join(directory, 'accounts.sqlite')
}

async function useServer(t, databasePath, { production = false, smtpPort } = {}) {
  const probe = createServer()
  const port = await listen(probe)
  await new Promise(resolve => probe.close(resolve))
  const baseURL = `http://127.0.0.1:${port}`
  const child = spawn(process.execPath, ['server/index.js'], {
    cwd: appDirectory,
    windowsHide: true,
    stdio: ['ignore', 'pipe', 'pipe'],
    env: {
      ...process.env,
      NODE_ENV: production ? 'production' : 'development',
      HOST: '127.0.0.1',
      PORT: String(port),
      EDIVA_DB_PATH: databasePath,
      EDIVA_ALLOWED_ORIGINS: publicOrigin,
      EDIVA_PUBLIC_APP_URL: publicOrigin,
      EDIVA_COURSE_ANSWER_KEYS_JSON: '{}',
      EDIVA_PAYMENTS_MODE: '',
      EDIVA_SMTP_HOST: smtpPort ? '127.0.0.1' : '',
      EDIVA_SMTP_PORT: smtpPort ? String(smtpPort) : '',
      EDIVA_SMTP_USER: '',
      EDIVA_SMTP_PASSWORD: '',
      EDIVA_MAIL_FROM: smtpPort ? 'contas@example.test' : '',
    },
  })
  let output = ''
  child.stdout.on('data', chunk => { output += chunk })
  child.stderr.on('data', chunk => { output += chunk })
  const exited = once(child, 'exit')
  async function stop() {
    if (child.exitCode === null && child.signalCode === null) child.kill()
    await exited
  }
  t.after(stop)
  for (let i = 0; i < 200; i++) {
    if (child.exitCode !== null) break
    try {
      if ((await fetch(baseURL + '/api/health', { signal: AbortSignal.timeout(300) })).ok) {
        return {
          stop,
          request(endpoint, body, cookie, origin = publicOrigin) {
            const headers = { Origin: origin }
            if (cookie) headers.Cookie = cookie
            if (body !== undefined) headers['Content-Type'] = 'application/json'
            return fetch(baseURL + '/api/auth/' + endpoint, {
              method: body === undefined ? 'GET' : 'POST',
              headers,
              body: body === undefined ? undefined : JSON.stringify(body),
              signal: AbortSignal.timeout(5000),
            })
          },
        }
      }
    } catch {
      // The child process may still be starting.
    }
    await delay(75)
  }
  assert.fail('Temporary EDIVA server did not start: ' + output)
}

function tokenFromEmail(message) {
  const restored = message.replace(/=\r\n/g, '')
  assert.ok(restored.includes(publicOrigin + '/confirmar-email#token'), 'Email links to the configured origin')
  const token = restored.match(/#token(?:=3D|=)([A-Za-z0-9_-]{43})/)?.[1]
  assert.ok(token, 'Email contains a confirmation token')
  return token
}

test('production awaits SMTP configuration before accepting signups', { timeout: 30_000 }, async (t) => {
  const databasePath = await makeDatabasePath(t)
  const server = await useServer(t, databasePath, { production: true })
  const response = await server.request('register', { name: studentName, email, password })
  assert.equal(response.status, 503)
  assert.equal(response.headers.get('Set-Cookie'), null)
  const db = new Database(databasePath, { readonly: true })
  assert.equal(db.prepare('SELECT COUNT(*) AS total FROM users').get().total, 0)
  db.close()
  await server.stop()
})

test('an emailed one-time link activates the correct account after its password is verified', { timeout: 60_000 }, async (t) => {
  const databasePath = await makeDatabasePath(t)
  const smtp = await useFakeSmtp(t)
  const server = await useServer(t, databasePath, { smtpPort: smtp.port })
  const data = { name: studentName, email, password }
  const registration = await server.request('register', { ...data, redirect: '/comprar?curso=adm' })
  assert.equal(registration.status, 201)
  assert.deepEqual(await registration.json(), { verificationRequired: true })
  assert.equal(registration.headers.get('Set-Cookie'), null)
  assert.equal(smtp.inbox.length, 1)
  assert.match(smtp.inbox[0].replace(/=\r\n/g, '').replace(/=3D/g, '='), /&redirect=%2Fcomprar%3Fcurso%3Dadm/)
  const token = tokenFromEmail(smtp.inbox[0])

  const duplicate = await server.request('register', data)
  assert.deepEqual(await duplicate.json(), { verificationRequired: true })
  assert.equal(smtp.inbox.length, 1)
  const blockedLogin = await server.request('login', { email, password })
  assert.equal(blockedLogin.status, 403)
  assert.equal((await blockedLogin.json()).verificationRequired, true)
  assert.equal((await server.request('verify-email', { token, password }, '', 'https://foreign.example.test')).status, 403)
  assert.equal((await server.request('verify-email', { token, password: 'Senha diferente' })).status, 400)

  const confirmation = await server.request('verify-email', { token, password })
  assert.equal(confirmation.status, 200)
  assert.deepEqual(await confirmation.json(), { verified: true })
  assert.equal(confirmation.headers.get('Set-Cookie'), null)
  assert.equal((await server.request('verify-email', { token, password })).status, 400)
  const login = await server.request('login', { email, password })
  assert.equal(login.status, 200)
  const cookie = login.headers.get('Set-Cookie').split(';')[0]
  assert.equal((await (await server.request('me', undefined, cookie)).json()).user.email, email)

  const unverified = await server.request('register', { ...data, email: otherEmail })
  assert.equal(unverified.status, 201)
  const oldToken = tokenFromEmail(smtp.inbox[1])
  const db = new Database(databasePath)
  try {
    db.prepare('UPDATE users SET email_verification_expires_at = ? WHERE email = ?').run(Date.now() - 1, otherEmail)
  } finally {
    db.close()
  }
  assert.equal((await server.request('verify-email', { token: oldToken, password })).status, 400)
  assert.deepEqual(await (await server.request('resend-verification', { email: otherEmail, password: 'Senha diferente' })).json(), { ok: true })
  assert.equal(smtp.inbox.length, 2)
  assert.deepEqual(await (await server.request('resend-verification', { email: otherEmail, password, redirect: '//foreign.example.test' })).json(), { ok: true })
  assert.equal(smtp.inbox.length, 3)
  assert.doesNotMatch(smtp.inbox[2], /redirect|foreign\.example\.test/)
  const newToken = tokenFromEmail(smtp.inbox[2])
  assert.equal((await server.request('verify-email', { token: oldToken, password })).status, 400)
  assert.equal((await server.request('verify-email', { token: newToken, password })).status, 200)
  await server.stop()
})

test('old unconfirmed sessions are invalidated while saved progress is preserved', { timeout: 60_000 }, async (t) => {
  const databasePath = await makeDatabasePath(t)
  const previous = await useServer(t, databasePath)
  const registration = await previous.request('register', { name: studentName, email, password })
  const { user } = await registration.json()
  const oldCookie = registration.headers.get('Set-Cookie').split(';')[0]
  await previous.stop()
  const db = new Database(databasePath)
  try {
    db.prepare('UPDATE users SET email_verified = 1 WHERE id = ?').run(user.id)
    db.prepare('INSERT INTO course_module_progress VALUES (?, ?, ?, ?)').run(user.id, 'adm', 1, Date.now())
  } finally {
    db.close()
  }

  const smtp = await useFakeSmtp(t)
  const server = await useServer(t, databasePath, { smtpPort: smtp.port })
  assert.equal((await (await server.request('me', undefined, oldCookie)).json()).user, null)
  assert.equal((await server.request('login', { email, password })).status, 403)
  assert.equal((await server.request('resend-verification', { email, password })).status, 200)
  assert.equal((await server.request('verify-email', { token: tokenFromEmail(smtp.inbox[0]), password })).status, 200)
  assert.equal((await (await server.request('me', undefined, oldCookie)).json()).user, null)
  assert.equal((await (await server.request('login', { email, password })).json()).user.id, user.id)
  const dbAfter = new Database(databasePath, { readonly: true })
  try {
    assert.equal(dbAfter.prepare('SELECT module_number FROM course_module_progress WHERE user_id = ?').get(user.id).module_number, 1)
  } finally {
    dbAfter.close()
  }
  await server.stop()
})
