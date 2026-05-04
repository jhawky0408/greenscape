export const useAuth = () => {
  const authenticated = useState('auth', () => false)
  const loading = useState('authLoading', () => true)

  const checkSession = async () => {
    loading.value = true
    try {
      const { data } = await useFetch('/api/admin/session')
      authenticated.value = data.value?.authenticated || false
      return authenticated.value
    } catch (error) {
      authenticated.value = false
      return false
    } finally {
      loading.value = false
    }
  }

  const login = async (username, password) => {
    try {
      const response = await $fetch('/api/admin/login', {
        method: 'POST',
        body: { username, password }
      })
      if (response.success) {
        authenticated.value = true
        return { success: true }
      }
      return { success: false, error: 'Login failed' }
    } catch (error) {
      return { success: false, error: error.data?.message || 'Login failed' }
    }
  }

  const logout = async () => {
    try {
      await $fetch('/api/admin/logout', { method: 'POST' })
    } catch (error) {
      // Ignore errors on logout
    }
    authenticated.value = false
    navigateTo('/admin/login')
  }

  return {
    authenticated,
    loading,
    checkSession,
    login,
    logout
  }
}
