<script setup>
definePageMeta({
  layout: false
})

const { login } = useAuth()

const form = reactive({
  username: '',
  password: ''
})

const isLoading = ref(false)
const error = ref('')

const handleSubmit = async () => {
  isLoading.value = true
  error.value = ''

  const result = await login(form.username, form.password)

  if (result.success) {
    navigateTo('/admin')
  } else {
    error.value = result.error || 'Invalid credentials'
  }

  isLoading.value = false
}
</script>

<template>
  <div class="min-h-screen bg-zinc-900 flex items-center justify-center px-4">
    <div class="w-full max-w-md">
      <!-- Logo -->
      <div class="text-center mb-8">
        <div class="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
          <svg class="w-10 h-10 text-zinc-700" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C9.5 2 7.5 4 7.5 6.5c0 1.5.7 2.8 1.8 3.7C6.5 11.3 4.5 14 4.5 17c0 2.8 2.2 5 5 5h5c2.8 0 5-2.2 5-5 0-3-2-5.7-4.8-6.8 1.1-.9 1.8-2.2 1.8-3.7C16.5 4 14.5 2 12 2z"/>
          </svg>
        </div>
        <h1 class="font-display text-2xl font-semibold text-white">GreenScape Admin</h1>
        <p class="text-gray-400 mt-2">Sign in to manage your website</p>
      </div>

      <!-- Login Form -->
      <div class="bg-white rounded-lg shadow-xl p-8">
        <form @submit.prevent="handleSubmit" class="space-y-6">
          <!-- Error Message -->
          <div v-if="error" class="bg-red-100 border border-red-300 text-red-700 px-4 py-3 rounded">
            {{ error }}
          </div>

          <div>
            <label for="username" class="block text-sm font-medium text-gray-700 mb-2">Username</label>
            <input
              id="username"
              v-model="form.username"
              type="text"
              required
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-zinc-500 focus:border-zinc-500 outline-none transition-colors"
              placeholder="Enter your username"
            />
          </div>

          <div>
            <label for="password" class="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <input
              id="password"
              v-model="form.password"
              type="password"
              required
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-zinc-500 focus:border-zinc-500 outline-none transition-colors"
              placeholder="Enter your password"
            />
          </div>

          <button
            type="submit"
            :disabled="isLoading"
            class="w-full bg-zinc-800 text-white py-3 rounded-lg font-medium hover:bg-zinc-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span v-if="isLoading">Signing in...</span>
            <span v-else>Sign In</span>
          </button>
        </form>

        <div class="mt-6 text-center">
          <NuxtLink to="/" class="text-zinc-600 hover:text-zinc-800 text-sm">
            &larr; Back to website
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>
