export default defineNuxtRouteMiddleware(async (to) => {
  // Skip middleware for login page
  if (to.path === '/admin/login') {
    return
  }

  // Check if user is authenticated
  try {
    const { data } = await useFetch('/api/admin/session')

    if (!data.value?.authenticated) {
      return navigateTo('/admin/login')
    }
  } catch (error) {
    return navigateTo('/admin/login')
  }
})
