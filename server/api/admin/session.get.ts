import { createHash } from 'crypto'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const session = getCookie(event, 'admin_session')
  const token = getCookie(event, 'admin_token')

  if (!session || !token) {
    return { authenticated: false }
  }

  // Verify token
  const expectedToken = createHash('sha256')
    .update(session + config.sessionSecret)
    .digest('hex')

  if (token !== expectedToken) {
    return { authenticated: false }
  }

  return { authenticated: true }
})
