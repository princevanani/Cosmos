function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

/**
 * Dummy login API.
 * Succeeds for any non-empty username/password after a short delay.
 */
export async function login({ username, password }) {
  await delay(700)

  const u = String(username ?? '').trim()
  const p = String(password ?? '').trim()

  if (!u || !p) {
    const err = new Error('Username and password are required.')
    err.code = 'VALIDATION_ERROR'
    throw err
  }

  return {
    token: `dummy-token-${Date.now()}`,
    user: { username: u }
  }
}

