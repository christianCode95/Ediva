import { createHash, randomUUID } from 'node:crypto'

export const googleFlowLifetimeMs = 10 * 60 * 1000
const digest = value => createHash('sha256').update(value).digest('hex')

export function createGoogleAccounts(database) {
  const columns = new Set(database.pragma('table_info(users)').map(column => column.name))
  if (!columns.has('google_subject')) database.exec('ALTER TABLE users ADD COLUMN google_subject TEXT')
  database.exec(`
    CREATE UNIQUE INDEX IF NOT EXISTS users_google_subject_idx ON users(google_subject)
      WHERE google_subject IS NOT NULL;
    CREATE TABLE IF NOT EXISTS google_auth_attempts (
      state_hash TEXT PRIMARY KEY,
      browser_hash TEXT NOT NULL,
      nonce TEXT NOT NULL,
      verifier TEXT NOT NULL,
      return_path TEXT NOT NULL,
      expires_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS google_account_links (
      browser_hash TEXT PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      subject TEXT NOT NULL,
      return_path TEXT NOT NULL,
      expires_at INTEGER NOT NULL
    );
  `)
  const insertAttempt = database.prepare('INSERT INTO google_auth_attempts VALUES (?, ?, ?, ?, ?, ?)')
  const consumeAttempt = database.prepare(`
    DELETE FROM google_auth_attempts WHERE state_hash = ? AND browser_hash = ? AND expires_at > ?
    RETURNING nonce, verifier AS codeVerifier, return_path AS returnPath
  `)
  const saveLink = database.prepare('INSERT OR REPLACE INTO google_account_links VALUES (?, ?, ?, ?, ?)')
  const readLink = database.prepare(`
    SELECT links.user_id AS userId, links.subject, links.return_path AS returnPath, users.password_hash AS passwordHash
    FROM google_account_links AS links JOIN users ON users.id = links.user_id
    WHERE browser_hash = ? AND expires_at > ?
  `)
  const deleteLink = database.prepare('DELETE FROM google_account_links WHERE browser_hash = ?')
  const bySubject = database.prepare('SELECT id FROM users WHERE google_subject = ?')
  const byEmail = database.prepare('SELECT id, google_subject, email_verified_at, password_hash FROM users WHERE email = ? COLLATE NOCASE')
  const publicUser = database.prepare('SELECT id, name, email, created_at FROM users WHERE id = ?')
  const attachSubject = database.prepare(`
    UPDATE users SET google_subject = ?, email_verified = 1, email_verified_at = COALESCE(email_verified_at, ?),
      email_verification_token_hash = NULL, email_verification_expires_at = NULL
    WHERE id = ? AND google_subject IS NULL
  `)
  const insertGoogleUser = database.prepare(`
    INSERT INTO users (id, name, email, password_hash, created_at, email_verified, email_verified_at, google_subject)
    VALUES (?, ?, ?, '', ?, 1, ?, ?)
  `)
  const clearSessions = database.prepare('DELETE FROM sessions WHERE user_id = ?')
  const purgeAttempts = database.prepare('DELETE FROM google_auth_attempts WHERE expires_at <= ?')
  const purgeLinks = database.prepare('DELETE FROM google_account_links WHERE expires_at <= ?')

  const acceptIdentity = database.transaction((identity, browserHash, returnPath, now) => {
    const linked = bySubject.get(identity.subject)
    if (linked) return { user: publicUser.get(linked.id), returnPath }
    const existing = byEmail.get(identity.email)
    if (!existing) {
      const id = randomUUID()
      insertGoogleUser.run(id, identity.name, identity.email, now, now, identity.subject)
      return { user: publicUser.get(id), returnPath }
    }
    if (existing.google_subject) return { conflict: true }
    if (existing.email_verified_at) {
      attachSubject.run(identity.subject, now, existing.id)
      return { user: publicUser.get(existing.id), returnPath }
    }
    if (!existing.password_hash) return { conflict: true }
    saveLink.run(browserHash, existing.id, identity.subject, returnPath, now + googleFlowLifetimeMs)
    return { requiresLink: true, returnPath }
  })

  const consumeLink = database.transaction((browserHash, expected, now) => {
    const pending = readLink.get(browserHash, now)
    if (!pending || pending.userId !== expected.userId || pending.subject !== expected.subject
      || pending.passwordHash !== expected.passwordHash) return null
    deleteLink.run(browserHash)
    if (bySubject.get(pending.subject)) return null
    if (!attachSubject.run(pending.subject, now, pending.userId).changes) return null
    clearSessions.run(pending.userId)
    return { user: publicUser.get(pending.userId), returnPath: pending.returnPath }
  })

  return {
    saveAttempt(attempt, browser, returnPath) {
      insertAttempt.run(digest(attempt.state), digest(browser), attempt.nonce, attempt.codeVerifier, returnPath, Date.now() + googleFlowLifetimeMs)
    },
    takeAttempt(state, browser) {
      return consumeAttempt.get(digest(state), digest(browser), Date.now())
    },
    acceptIdentity(identity, browser, returnPath) {
      return acceptIdentity.immediate(identity, digest(browser), returnPath, Date.now())
    },
    pendingLink(browser) {
      return readLink.get(digest(browser), Date.now())
    },
    link(browser, pending) {
      return consumeLink.immediate(digest(browser), pending, Date.now())
    },
    cleanup(now) {
      purgeAttempts.run(now)
      purgeLinks.run(now)
    },
  }
}
