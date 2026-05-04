<script setup>
definePageMeta({
  layout: 'admin'
})

const { data: content, refresh } = await useFetch('/api/about-page', {
  default: () => ({})
})

const form = reactive({
  heroTitle: '',
  heroSubtitle: '',
  heroImage: '',
  storyTitle: '',
  storyContent: '',
  storyContent2: '',
  teamImage: '',
  missionTitle: '',
  missionContent: ''
})

const isLoading = ref(false)
const saveSuccess = ref(false)
const saveError = ref('')

watchEffect(() => {
  if (content.value) {
    form.heroTitle = content.value.heroTitle || 'About GreenScape'
    form.heroSubtitle = content.value.heroSubtitle || ''
    form.heroImage = content.value.heroImage || ''
    form.storyTitle = content.value.storyTitle || 'Our Story'
    form.storyContent = content.value.storyContent || ''
    form.storyContent2 = content.value.storyContent2 || ''
    form.teamImage = content.value.teamImage || ''
    form.missionTitle = content.value.missionTitle || 'Our Mission'
    form.missionContent = content.value.missionContent || ''
  }
})

const handleSave = async () => {
  isLoading.value = true
  saveSuccess.value = false
  saveError.value = ''

  try {
    await $fetch('/api/about-page', {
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
        <h1 class="text-2xl font-display font-semibold text-gray-900">Edit About Page</h1>
        <p class="text-gray-500 mt-1">Customize your about page content</p>
      </div>
      <div class="flex gap-3">
        <NuxtLink to="/about" target="_blank" class="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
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
      About page saved successfully!
    </div>
    <div v-if="saveError" class="bg-red-100 border border-red-300 text-red-800 px-4 py-3 rounded-lg mb-6">
      {{ saveError }}
    </div>

    <div class="space-y-6">
      <!-- Hero Section -->
      <div class="bg-white rounded-lg shadow">
        <div class="p-6 border-b border-gray-200">
          <h2 class="text-lg font-semibold text-gray-900">Hero Section</h2>
          <p class="text-sm text-gray-500 mt-1">The banner at the top of the about page</p>
        </div>
        <div class="p-6 space-y-5">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            <AdminFormField
              v-model="form.heroTitle"
              label="Page Title"
              placeholder="About GreenScape"
            />
            <AdminFormField
              v-model="form.heroSubtitle"
              label="Subtitle"
              placeholder="Your tagline here..."
            />
          </div>
          <AdminImageUpload
            v-model="form.heroImage"
            label="Hero Image"
          />
        </div>
      </div>

      <!-- Story Section -->
      <div class="bg-white rounded-lg shadow">
        <div class="p-6 border-b border-gray-200">
          <h2 class="text-lg font-semibold text-gray-900">Our Story Section</h2>
          <p class="text-sm text-gray-500 mt-1">Tell your company's history</p>
        </div>
        <div class="p-6 space-y-5">
          <AdminFormField
            v-model="form.storyTitle"
            label="Story Title"
            placeholder="Our Story"
          />
          <AdminFormField
            v-model="form.storyContent"
            type="textarea"
            label="Story Content (Paragraph 1)"
            :rows="4"
            placeholder="Tell the beginning of your story..."
          />
          <AdminFormField
            v-model="form.storyContent2"
            type="textarea"
            label="Story Content (Paragraph 2)"
            :rows="4"
            placeholder="Continue your story..."
          />
          <AdminImageUpload
            v-model="form.teamImage"
            label="Team Image"
          />
        </div>
      </div>

      <!-- Mission Section -->
      <div class="bg-white rounded-lg shadow">
        <div class="p-6 border-b border-gray-200">
          <h2 class="text-lg font-semibold text-gray-900">Mission Section</h2>
          <p class="text-sm text-gray-500 mt-1">Your company's purpose and values</p>
        </div>
        <div class="p-6 space-y-5">
          <AdminFormField
            v-model="form.missionTitle"
            label="Mission Title"
            placeholder="Our Mission"
          />
          <AdminFormField
            v-model="form.missionContent"
            type="textarea"
            label="Mission Statement"
            :rows="4"
            placeholder="Describe your company's mission..."
          />
        </div>
      </div>
    </div>
  </div>
</template>
