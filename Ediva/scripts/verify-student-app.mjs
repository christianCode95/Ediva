const value = process.env.VITE_STUDENT_APP_URL
let studentURL
try {
  studentURL = new URL(value)
} catch {
  throw new Error('Configure STUDENT_APP_URL com a URL publicada da área do aluno antes de executar o Pages.')
}

const localTest = studentURL.protocol === 'http:'
  && ['localhost', '127.0.0.1', '[::1]'].includes(studentURL.hostname)
if ((studentURL.protocol !== 'https:' && !localTest)
  || studentURL.username || studentURL.password || studentURL.search || studentURL.hash) {
  throw new Error('A área do aluno deve usar uma URL HTTPS sem credenciais, parâmetros ou fragmentos.')
}

studentURL.pathname = studentURL.pathname.replace(/\/+$/, '') + '/'
async function readStudentConfiguration(path) {
  try {
    const response = await fetch(new URL(path, studentURL), {
      headers: { Accept: 'application/json' },
      redirect: 'error',
      signal: AbortSignal.timeout(15000),
    })
    if (response.ok) return await response.json()
  } catch {
    return null
  }
  return null
}

const health = await readStudentConfiguration('api/health')
if (health?.status !== 'ok') {
  throw new Error('A área do aluno ainda não respondeu corretamente. Confirme a publicação do servidor antes do Pages.')
}

if (!localTest) {
  const [auth, payments] = await Promise.all([
    readStudentConfiguration('api/auth/config'),
    readStudentConfiguration('api/payments/config'),
  ])
  if (auth?.googleAvailable !== true || auth.googleRequired !== true) {
    throw new Error('Configure o login obrigatório pelo Google na área do aluno antes de publicar.')
  }
  if (payments?.checkoutAvailable !== true || payments.enforcementEnabled !== true || payments.testMode !== false) {
    throw new Error('Configure o Mercado Pago em modo de produção na área do aluno antes de publicar.')
  }
}

console.log('Área do aluno disponível. A publicação das páginas públicas pode continuar.')
