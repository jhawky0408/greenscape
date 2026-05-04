export default defineEventHandler(async (event) => {
  deleteCookie(event, 'super_admin_session', { path: '/' })
  deleteCookie(event, 'super_admin_token', { path: '/' })

  return { success: true }
})
