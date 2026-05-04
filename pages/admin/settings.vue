<script setup>
definePageMeta({
  layout: 'admin'
})

const { refreshSettings } = useSiteSettings()

const { data: settings, refresh } = await useFetch('/api/site-settings', {
  default: () => ({})
})

const form = reactive({
  siteName: '',
  siteTagline: '',
  siteDescription: '',
  contactEmail: '',
  contactPhone: '',
  address: '',
  businessHours: '',
  facebook: '',
  instagram: '',
  twitter: ''
})

const isLoading = ref(false)
const saveSuccess = ref(false)
const saveError = ref('')

// Initialize form with settings data
watchEffect(() => {
  if (settings.value) {
    form.siteName = settings.value.siteName || ''
    form.siteTagline = settings.value.siteTagline || ''
    form.siteDescription = settings.value.siteDescription || ''
    form.contactEmail = settings.value.contactEmail || ''
    form.contactPhone = settings.value.contactPhone || ''
    form.address = settings.value.address || ''
    form.businessHours = settings.value.businessHours || ''
    form.facebook = settings.value.socialLinks?.facebook || ''
    form.instagram = settings.value.socialLinks?.instagram || ''
    form.twitter = settings.value.socialLinks?.twitter || ''
  }
})

const handleSave = async () => {
  isLoading.value = true
  saveSuccess.value = false
  saveError.value = ''

  try {
    await $fetch('/api/site-settings', {
      method: 'PUT',
      body: {
        siteName: form.siteName,
        siteTagline: form.siteTagline,
        siteDescription: form.siteDescription,
        contactEmail: form.contactEmail,
        contactPhone: form.contactPhone,
        address: form.address,
        businessHours: form.businessHours,
        socialLinks: {
          facebook: form.facebook,
          instagram: form.instagram,
          twitter: form.twitter
        }
      }
    })
    saveSuccess.value = true
    await refresh()
    await refreshSettings()
    setTimeout(() => {
      saveSuccess.value = false
    }, 3000)
  } catch (error) {
    saveError.value = 'Failed to save settings. Please try again.'
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div>
    <div class="flex items-center justify-between mb-8">
      <h1 class="text-2xl font-display font-semibold text-gray-900">Site Settings</h1>
      <button
        @click="handleSave"
        :disabled="isLoading"
        class="bg-zinc-800 text-white px-6 py-2 rounded-lg font-medium hover:bg-zinc-900 transition-colors disabled:opacity-50"
      >
        <span v-if="isLoading">Saving...</span>
        <span v-else>Save Changes</span>
      </button>
    </div>

    <!-- Success/Error Messages -->
    <div v-if="saveSuccess" class="bg-green-100 border border-green-300 text-green-800 px-4 py-3 rounded-lg mb-6">
      Settings saved successfully!
    </div>
    <div v-if="saveError" class="bg-red-100 border border-red-300 text-red-800 px-4 py-3 rounded-lg mb-6">
      {{ saveError }}
    </div>

    <div class="space-y-6">
      <!-- Branding -->
      <div class="bg-white rounded-lg shadow">
        <div class="p-6 border-b border-gray-200">
          <h2 class="text-lg font-semibold text-gray-900">Branding</h2>
          <p class="text-sm text-gray-500 mt-1">Your business name and description</p>
        </div>
        <div class="p-6 space-y-5">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            <AdminFormField
              v-model="form.siteName"
              label="Site Name"
              placeholder="GreenScape"
            />
            <AdminFormField
              v-model="form.siteTagline"
              label="Tagline"
              placeholder="Professional Landscaping Services"
            />
          </div>
          <AdminFormField
            v-model="form.siteDescription"
            type="textarea"
            label="Site Description"
            placeholder="A brief description of your business..."
            hint="This appears in the footer and meta descriptions"
          />
        </div>
      </div>

      <!-- Contact Info -->
      <div class="bg-white rounded-lg shadow">
        <div class="p-6 border-b border-gray-200">
          <h2 class="text-lg font-semibold text-gray-900">Contact Information</h2>
          <p class="text-sm text-gray-500 mt-1">How customers can reach you</p>
        </div>
        <div class="p-6 space-y-5">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            <AdminFormField
              v-model="form.contactEmail"
              type="email"
              label="Email"
              placeholder="info@greenscape.com"
            />
            <AdminFormField
              v-model="form.contactPhone"
              type="tel"
              label="Phone"
              placeholder="(555) 123-4567"
            />
          </div>
          <AdminFormField
            v-model="form.address"
            label="Address"
            placeholder="123 Garden Way, Portland, OR 97201"
          />
          <AdminFormField
            v-model="form.businessHours"
            label="Business Hours"
            placeholder="Mon-Fri: 7am-6pm, Sat: 8am-4pm"
          />
        </div>
      </div>

      <!-- Social Links -->
      <div class="bg-white rounded-lg shadow">
        <div class="p-6 border-b border-gray-200">
          <h2 class="text-lg font-semibold text-gray-900">Social Media</h2>
          <p class="text-sm text-gray-500 mt-1">Links to your social profiles</p>
        </div>
        <div class="p-6 space-y-5">
          <AdminFormField
            v-model="form.facebook"
            type="url"
            label="Facebook URL"
            placeholder="https://facebook.com/greenscape"
          />
          <AdminFormField
            v-model="form.instagram"
            type="url"
            label="Instagram URL"
            placeholder="https://instagram.com/greenscape"
          />
          <AdminFormField
            v-model="form.twitter"
            type="url"
            label="Twitter URL"
            placeholder="https://twitter.com/greenscape"
          />
        </div>
      </div>
    </div>
  </div>
</template>
