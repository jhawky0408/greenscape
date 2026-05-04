<script setup>
definePageMeta({
  layout: 'admin'
})

const { data: content, refresh } = await useFetch('/api/services-page', {
  default: () => ({})
})

const form = reactive({
  heroTitle: '',
  heroSubtitle: '',
  heroImage: ''
})

const isLoading = ref(false)
const saveSuccess = ref(false)
const saveError = ref('')

watchEffect(() => {
  if (content.value) {
    form.heroTitle = content.value.heroTitle || 'Our Services'
    form.heroSubtitle = content.value.heroSubtitle || ''
    form.heroImage = content.value.heroImage || ''
  }
})

const handleSave = async () => {
  isLoading.value = true
  saveSuccess.value = false
  saveError.value = ''

  try {
    await $fetch('/api/services-page', {
      method: 'PUT',
      body: form
    })
    saveSuccess.value = true
    await refresh()
    setTimeout(() => {
      saveSuccess.value = false
    }, 3000)
  } catch (error) {
    saveError.value = 'Failed to save. Please try again.'
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div>
    <div class="flex items-center justify-between mb-8">
      <div>
        <h1 class="text-2xl font-display font-semibold text-gray-900">Edit Services Page</h1>
        <p class="text-gray-500 mt-1">Customize your services page content</p>
      </div>
      <div class="flex gap-3">
        <NuxtLink to="/services" target="_blank" class="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
          Preview
        </NuxtLink>
        <button
          @click="handleSave"
          :disabled="isLoading"
          class="bg-zinc-800 text-white px-6 py-2 rounded-lg font-medium hover:bg-zinc-900 transition-colors disabled:opacity-50"
        >
          <span v-if="isLoading">Saving...</span>
          <span v-else>Save Changes</span>
        </button>
      </div>
    </div>

    <!-- Messages -->
    <div v-if="saveSuccess" class="bg-green-100 border border-green-300 text-green-800 px-4 py-3 rounded-lg mb-6">
      Services page saved successfully!
    </div>
    <div v-if="saveError" class="bg-red-100 border border-red-300 text-red-800 px-4 py-3 rounded-lg mb-6">
      {{ saveError }}
    </div>

    <div class="space-y-6">
      <!-- Hero Section -->
      <div class="bg-white rounded-lg shadow">
        <div class="p-6 border-b border-gray-200">
          <h2 class="text-lg font-semibold text-gray-900">Hero Section</h2>
          <p class="text-sm text-gray-500 mt-1">The banner at the top of the services page</p>
        </div>
        <div class="p-6 space-y-5">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            <AdminFormField
              v-model="form.heroTitle"
              label="Page Title"
              placeholder="Our Services"
            />
            <AdminFormField
              v-model="form.heroSubtitle"
              label="Subtitle"
              placeholder="Comprehensive landscaping solutions..."
            />
          </div>
          <AdminImageUpload
            v-model="form.heroImage"
            label="Hero Image"
          />
        </div>
      </div>

      <!-- Info Box -->
      <div class="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <div class="flex items-start gap-3">
          <svg class="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>
            <h3 class="font-medium text-blue-900">Service Details</h3>
            <p class="text-blue-700 text-sm mt-1">
              To manage individual services (add, edit, or remove), connect to Strapi CMS. This will give you full control over service content, images, and features.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
