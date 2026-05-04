import { createHash } from 'crypto'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()

  const sessionToken = getCookie(event, 'super_admin_session')
  const tokenHash = getCookie(event, 'super_admin_token')

  if (!sessionToken || !tokenHash) {
    return { authenticated: false }
  }

  // Verify token integrity
  const expectedHash = createHash('sha256')
    .update(sessionToken + config.sessionSecret)
    .digest('hex')

  if (tokenHash !== expectedHash) {
    return { authenticated: false }
  }

  return { authenticated: true }
})
