import { createHash } from 'crypto'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const config = useRuntimeConfig()

  const { username, password } = body

  if (!username || !password) {
    throw createError({
      statusCode: 400,
      message: 'Username and password are required'
    })
  }

  if (username !== config.superAdminUsername || password !== config.superAdminPassword) {
    throw createError({
      statusCode: 401,
      message: 'Invalid credentials'
    })
  }

  // Create session token
  const sessionToken = createHash('sha256')
    .update(`${username}-${Date.now()}-${config.sessionSecret}`)
    .digest('hex')

  const tokenHash = createHash('sha256')
    .update(sessionToken + config.sessionSecret)
    .digest('hex')

  // Set cookies (7 days expiry)
  const maxAge = 60 * 60 * 24 * 7

  setCookie(event, 'super_admin_session', sessionToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge,
    path: '/'
  })

  setCookie(event, 'super_admin_token', tokenHash, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge,
    path: '/'
  })

  return { success: true }
})
