import nodemailer from 'nodemailer'

export const emailVerificationLifetimeMs = 30 * 60 * 1000
const emailPattern = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i

export function isEmailAddress(value) {
  return value.length <= 254 && emailPattern.test(value)
}

function publicOrigin(value, production) {
  try {
    const url = new URL(value)
    const local = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)
    const validProtocol = url.protocol === 'https:' || (!production && local && url.protocol === 'http:')
    if (validProtocol && !url.username && !url.password && url.pathname === '/' && !url.search && !url.hash) {
      return url.origin
    }
  } catch {
    // Missing or invalid host configuration leaves email delivery unavailable.
  }
  return null
}

export function createVerificationMailer(env, production) {
  const host = env.EDIVA_SMTP_HOST?.trim()
  const user = env.EDIVA_SMTP_USER
  const pass = env.EDIVA_SMTP_PASSWORD
  const from = env.EDIVA_MAIL_FROM?.trim() || ''
  const port = Number(env.EDIVA_SMTP_PORT || 587)
  const required = production || Boolean(host || user || pass || from || env.EDIVA_SMTP_PORT)
  const origin = publicOrigin(env.EDIVA_PUBLIC_APP_URL || env.RENDER_EXTERNAL_URL, production)
  const local = !production && ['localhost', '127.0.0.1', '::1'].includes(host)
  const credentials = user && pass ? { user, pass } : null
  const validAuth = credentials || (local && !user && !pass)

  if (!host || !origin || !isEmailAddress(from) || !validAuth || !Number.isInteger(port) || port < 1 || port > 65535) {
    return { required, sendVerification: null }
  }

  const secure = port === 465
  const transport = nodemailer.createTransport({
    host,
    port,
    secure,
    requireTLS: !secure && !local,
    auth: credentials || undefined,
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 10000,
  }, {
    from: { name: 'EDIVA', address: from },
    disableFileAccess: true,
    disableUrlAccess: true,
  })

  return {
    required,
    async sendVerification(email, token, returnPath) {
      const link = new URL('/confirmar-email', origin)
      const fragment = new URLSearchParams({ token })
      if (returnPath !== '/conta') fragment.set('redirect', returnPath)
      link.hash = fragment.toString()
      await transport.sendMail({
        to: { address: email },
        subject: 'Confirme seu e-mail na EDIVA',
        text: [
          'Para ativar sua conta na EDIVA, abra o link e informe a senha do seu cadastro.',
          link.href,
          'O link é válido por 30 minutos. Use-o apenas se você iniciou o cadastro ou solicitou a confirmação.',
        ].join('\n\n'),
      })
    },
  }
}
