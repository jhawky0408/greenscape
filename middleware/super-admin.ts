export default defineNuxtRouteMiddleware(async (to) => {
  // Skip middleware for login page
  if (to.path === '/super-admin/login') {
    return
  }

  // Check authentication
  try {
    const { data } = await useFetch('/api/super-admin/session')

    if (!data.value?.authenticated) {
      return navigateTo('/super-admin/login')
    }
  } catch {
    return navigateTo('/super-admin/login')
  }
})
