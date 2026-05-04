<script setup lang="ts">
definePageMeta({
  layout: false
})

const router = useRouter()

const form = reactive({
  username: '',
  password: ''
})

const isLoading = ref(false)
const error = ref('')

const handleLogin = async () => {
  isLoading.value = true
  error.value = ''

  try {
    await $fetch('/api/super-admin/login', {
      method: 'POST',
      body: form
    })
    router.push('/super-admin')
  } catch (e: any) {
    error.value = e.data?.message || 'Login failed'
  } finally {
    isLoading.value = false
  }
}

// Check if already logged in
onMounted(async () => {
  try {
    const { data } = await useFetch('/api/super-admin/session')
    if (data.value?.authenticated) {
      router.push('/super-admin')
    }
  } catch {}
})
</script>

<template>
  <div class="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-4">
    <!-- Background Effects -->
    <div class="fixed inset-0 overflow-hidden pointer-events-none">
      <div class="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[120px]"></div>
      <div class="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/20 rounded-full blur-[120px]"></div>
    </div>

    <div class="relative w-full max-w-md">
      <!-- Logo -->
      <div class="text-center mb-8">
        <div class="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 mb-4">
          <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <h1 class="text-2xl font-bold text-white mb-2">Super Admin</h1>
        <p class="text-white/50 text-sm">Site Builder & Template Manager</p>
      </div>

      <!-- Login Form -->
      <div class="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8">
        <form @submit.prevent="handleLogin" class="space-y-6">
          <!-- Error Message -->
          <div v-if="error" class="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
            {{ error }}
          </div>

          <div>
            <label class="block text-white/70 text-sm font-medium mb-2">Username</label>
            <input
              v-model="form.username"
              type="text"
              required
              class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all"
              placeholder="Enter username"
            />
          </div>

          <div>
            <label class="block text-white/70 text-sm font-medium mb-2">Password</label>
            <input
              v-model="form.password"
              type="password"
              required
              class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all"
              placeholder="Enter password"
            />
          </div>

          <button
            type="submit"
            :disabled="isLoading"
            class="w-full py-3 px-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white font-semibold rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {{ isLoading ? 'Signing in...' : 'Sign In' }}
          </button>
        </form>
      </div>

      <!-- Footer Link -->
      <p class="text-center mt-6 text-white/40 text-sm">
        Looking for the client admin?
        <NuxtLink to="/admin/login" class="text-purple-400 hover:text-purple-300 ml-1">
          Go to Admin Panel
        </NuxtLink>
      </p>
    </div>
  </div>
</template>
