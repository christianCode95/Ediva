import { createHash, randomBytes } from 'node:crypto'
import { OAuth2Client } from 'google-auth-library'

const googleIssuers = new Set(['accounts.google.com', 'https://accounts.google.com'])
const localHosts = new Set(['localhost', '127.0.0.1', '[::1]'])
const flowBindingPattern = /^[A-Za-z0-9_-]{43}$/

function callbackAddress(value, isProduction) {
  if (!value) return null
  try {
    const url = new URL(value)
    if (url.username || url.password || url.pathname !== '/' || url.search || url.hash) return null
    const localHttp = !isProduction && url.protocol === 'http:' && localHosts.has(url.hostname)
    if (url.protocol !== 'https:' && !localHttp) return null
    return new URL('/api/auth/google/callback', url).href
  } catch {
    return null
  }
}

function authError(code, message) {
  return Object.assign(new Error(message), { code })
}

export function createGoogleAuth({ env = process.env, isProduction, client } = {}) {
  const required = env.EDIVA_GOOGLE_AUTH_REQUIRED === 'true'
  const clientId = env.EDIVA_GOOGLE_CLIENT_ID?.trim()
  const clientSecret = env.EDIVA_GOOGLE_CLIENT_SECRET?.trim()
  const callbackUrl = callbackAddress(env.EDIVA_PUBLIC_APP_URL || env.RENDER_EXTERNAL_URL, isProduction)
  const available = Boolean(clientId && clientSecret && callbackUrl)
  const oauth = available && (client || new OAuth2Client({
    clientId,
    clientSecret,
    redirectUri: callbackUrl,
    transporterOptions: { timeout: 10_000, redirect: 'error' },
  }))

  function requireAvailability() {
    if (!available) {
      throw authError('google_unavailable', 'O acesso pelo Google está temporariamente indisponível.')
    }
  }

  function begin() {
    requireAvailability()
    const state = randomBytes(32).toString('base64url')
    const nonce = randomBytes(32).toString('base64url')
    const codeVerifier = randomBytes(32).toString('base64url')
    const codeChallenge = createHash('sha256').update(codeVerifier).digest('base64url')
    const url = oauth.generateAuthUrl({
      client_id: clientId,
      redirect_uri: callbackUrl,
      response_type: 'code',
      scope: ['openid', 'email', 'profile'],
      access_type: 'online',
      prompt: 'select_account',
      state,
      nonce,
      code_challenge: codeChallenge,
      code_challenge_method: 'S256',
    })
    return { url, state, nonce, codeVerifier }
  }

  async function exchange({ code, codeVerifier, nonce }) {
    requireAvailability()
    let payload
    try {
      if (typeof code !== 'string' || !code || code.length > 4096
        || typeof codeVerifier !== 'string' || !flowBindingPattern.test(codeVerifier)
        || typeof nonce !== 'string' || !flowBindingPattern.test(nonce)) {
        throw new Error('Invalid Google login attempt')
      }
      const { tokens } = await oauth.getToken({ code, codeVerifier, redirect_uri: callbackUrl })
      if (typeof tokens.id_token !== 'string' || !tokens.id_token) throw new Error('Missing Google ID token')

      // The library verifies Google's signature and standard token claims.
      const ticket = await oauth.verifyIdToken({ idToken: tokens.id_token, audience: clientId })
      payload = ticket.getPayload()
      if (!payload || !googleIssuers.has(payload.iss) || payload.aud !== clientId
        || (payload.azp !== undefined && payload.azp !== clientId)
        || !Number.isSafeInteger(payload.exp) || payload.exp * 1000 <= Date.now()
        || payload.nonce !== nonce
        || typeof payload.sub !== 'string' || !/^[\x21-\x7e]{1,255}$/.test(payload.sub)) {
        throw new Error('Invalid Google identity')
      }
    } catch {
      throw authError('google_auth_failed', 'Não foi possível confirmar a entrada pelo Google.')
    }

    const email = typeof payload.email === 'string' ? payload.email.toLowerCase() : ''
    if (payload.email_verified !== true || email.length > 254 || !/^[a-z\d._+-]+@gmail\.com$/.test(email)) {
      throw authError('google_gmail_required', 'Entre com uma conta Gmail verificada pelo Google.')
    }

    const profileName = typeof payload.name === 'string' ? payload.name.trim().replace(/\s+/gu, ' ') : ''
    const name = Array.from(profileName || email.split('@')[0]).slice(0, 80).join('')
    return { subject: payload.sub, email, name }
  }

  return { available, required, callbackUrl, begin, exchange }
}
