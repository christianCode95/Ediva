import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import test from 'node:test'
import { createGoogleAuth } from '../server/google-auth.js'

const env = {
  EDIVA_GOOGLE_AUTH_REQUIRED: 'true',
  EDIVA_GOOGLE_CLIENT_ID: 'test-client.apps.googleusercontent.com',
  EDIVA_GOOGLE_CLIENT_SECRET: 'fake-client-secret',
  EDIVA_PUBLIC_APP_URL: 'https://alunos.ediva.example',
}
const callback = env.EDIVA_PUBLIC_APP_URL + '/api/auth/google/callback'
const exchangeInput = { code: 'testing-code', codeVerifier: 'v'.repeat(43), nonce: 'n'.repeat(43) }

test('Google authorization uses the configured callback and binds state, nonce and PKCE', () => {
  const auth = createGoogleAuth({ env, isProduction: true })
  assert.equal(auth.required, true)
  assert.equal(auth.available, true)
  assert.equal(auth.callbackUrl, callback)
  const first = auth.begin()
  const second = auth.begin()
  for (const field of ['state', 'nonce', 'codeVerifier']) {
    assert.match(first[field], /^[A-Za-z0-9_-]{43}$/)
    assert.notEqual(first[field], second[field])
  }

  const url = new URL(first.url)
  assert.equal(url.origin, 'https://accounts.google.com')
  assert.equal(url.searchParams.get('response_type'), 'code')
  assert.equal(url.searchParams.get('redirect_uri'), callback)
  assert.equal(url.searchParams.get('access_type'), 'online')
  assert.equal(url.searchParams.get('scope'), 'openid email profile')
  assert.equal(url.searchParams.get('state'), first.state)
  assert.equal(url.searchParams.get('nonce'), first.nonce)
  assert.equal(url.searchParams.get('code_challenge_method'), 'S256')
  assert.equal(url.searchParams.get('code_challenge'), createHash('sha256').update(first.codeVerifier).digest('base64url'))
  assert.equal(url.searchParams.has('client_secret'), false)
  assert.equal(url.searchParams.has('code_verifier'), false)
})

test('Google login needs credentials and a trusted HTTPS origin in production', async () => {
  const localEnv = { ...env, EDIVA_PUBLIC_APP_URL: 'http://127.0.0.1:5173' }
  const development = createGoogleAuth({ env: localEnv, isProduction: false })
  assert.equal(development.callbackUrl, 'http://127.0.0.1:5173/api/auth/google/callback')
  assert.equal(development.available, true)
  for (const input of [localEnv, { ...env, EDIVA_GOOGLE_CLIENT_SECRET: '' },
    { ...env, EDIVA_PUBLIC_APP_URL: 'https://alunos.ediva.example/outro?return=1' }]) {
    const auth = createGoogleAuth({ env: input, isProduction: true })
    assert.equal(auth.required, true)
    assert.equal(auth.available, false)
    assert.throws(() => auth.begin(), { code: 'google_unavailable' })
    await assert.rejects(auth.exchange(exchangeInput), { code: 'google_unavailable' })
  }
})

function mockGoogle(payload) {
  const calls = []
  const client = {
    async getToken(input) {
      calls.push({ input })
      return { tokens: { id_token: 'mock-google-id-token' } }
    },
    async verifyIdToken(input) {
      calls.push({ verified: input })
      return { getPayload: () => payload }
    },
  }
  return { auth: createGoogleAuth({ env, isProduction: true, client }), calls }
}

function validIdentity(overrides = {}) {
  return {
    iss: 'https://accounts.google.com',
    aud: env.EDIVA_GOOGLE_CLIENT_ID,
    exp: Math.floor(Date.now() / 1000) + 600,
    nonce: exchangeInput.nonce,
    sub: 'stable-google-subject',
    email: 'Test.Student@GMAIL.COM',
    email_verified: true,
    name: ' Ana   de Sá ',
    ...overrides,
  }
}

test('Google login returns only verified account identity and preserves the stable subject', async () => {
  const { auth, calls } = mockGoogle(validIdentity())
  assert.deepEqual(await auth.exchange(exchangeInput), {
    subject: 'stable-google-subject', email: 'test.student@gmail.com', name: 'Ana de Sá',
  })
  assert.deepEqual(calls, [
    { input: { code: exchangeInput.code, codeVerifier: exchangeInput.codeVerifier, redirect_uri: callback } },
    { verified: { idToken: 'mock-google-id-token', audience: env.EDIVA_GOOGLE_CLIENT_ID } },
  ])
  const { auth: withoutName } = mockGoogle(validIdentity({ name: undefined }))
  assert.equal((await withoutName.exchange(exchangeInput)).name, 'test.student')
})

test('Google login rejects mismatched token claims and emails outside verified Gmail', async () => {
  for (const claim of [
    { nonce: 'another-attempt' }, { aud: 'another-client' }, { azp: 'another-client' },
    { iss: 'https://another-issuer.example' }, { exp: Math.floor(Date.now() / 1000) - 1 },
    { sub: '' },
  ]) {
    const { auth } = mockGoogle(validIdentity(claim))
    await assert.rejects(auth.exchange(exchangeInput), { code: 'google_auth_failed' })
  }

  for (const claim of [
    { email_verified: false }, { email_verified: 'true' }, { email: 'student@example.com' },
    { email: 'student@gmail.com.example.com' },
  ]) {
    const { auth } = mockGoogle(validIdentity(claim))
    await assert.rejects(auth.exchange(exchangeInput), { code: 'google_gmail_required' })
  }

  const { auth, calls } = mockGoogle(validIdentity())
  await assert.rejects(auth.exchange({ ...exchangeInput, codeVerifier: 'invalid' }), { code: 'google_auth_failed' })
  assert.deepEqual(calls, [])
})
