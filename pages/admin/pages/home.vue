<script setup>
definePageMeta({
  layout: 'admin'
})

const { data: content, refresh } = await useFetch('/api/home-page', {
  default: () => ({})
})

const form = reactive({
  heroTitle: '',
  heroTitleHighlight: '',
  heroSubtitle: '',
  heroImage: '',
  heroCta: '',
  servicesSubtitle: '',
  servicesTitle: '',
  servicesDescription: '',
  aboutSubtitle: '',
  aboutTitle: '',
  aboutDescription: '',
  aboutImage: '',
  gallerySubtitle: '',
  galleryTitle: '',
  galleryDescription: '',
  testimonialsSubtitle: '',
  testimonialsTitle: '',
  ctaTitle: '',
  ctaDescription: '',
  ctaButtonText: ''
})

const isLoading = ref(false)
const saveSuccess = ref(false)
const saveError = ref('')

watchEffect(() => {
  if (content.value) {
    form.heroTitle = content.value.heroTitle || 'Transform Your'
    form.heroTitleHighlight = content.value.heroTitleHighlight || 'Outdoor Space'
    form.heroSubtitle = content.value.heroSubtitle || ''
    form.heroImage = content.value.heroImage || ''
    form.heroCta = content.value.heroCta || 'Get Started'
    form.servicesSubtitle = content.value.servicesSubtitle || 'What We Offer'
    form.servicesTitle = content.value.servicesTitle || 'Our Services'
    form.servicesDescription = content.value.servicesDescription || ''
    form.aboutSubtitle = content.value.aboutSubtitle || 'About Us'
    form.aboutTitle = content.value.aboutTitle || ''
    form.aboutDescription = content.value.aboutDescription || ''
    form.aboutImage = content.value.aboutImage || ''
    form.gallerySubtitle = content.value.gallerySubtitle || 'Our Work'
    form.galleryTitle = content.value.galleryTitle || 'Featured Projects'
    form.galleryDescription = content.value.galleryDescription || ''
    form.testimonialsSubtitle = content.value.testimonialsSubtitle || 'Testimonials'
    form.testimonialsTitle = content.value.testimonialsTitle || 'What Our Clients Say'
    form.ctaTitle = content.value.ctaTitle || ''
    form.ctaDescription = content.value.ctaDescription || ''
    form.ctaButtonText = content.value.ctaButtonText || 'Get Your Free Quote'
  }
})

const handleSave = async () => {
  isLoading.value = true
  saveSuccess.value = false
  saveError.value = ''

  try {
    await $fetch('/api/home-page', {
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
        <h1 class="text-2xl font-display font-semibold text-gray-900">Edit Home Page</h1>
        <p class="text-gray-500 mt-1">Customize your homepage content</p>
      </div>
      <div class="flex gap-3">
        <NuxtLink to="/" target="_blank" class="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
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
      Home page saved successfully!
    </div>
    <div v-if="saveError" class="bg-red-100 border border-red-300 text-red-800 px-4 py-3 rounded-lg mb-6">
      {{ saveError }}
    </div>

    <div class="space-y-6">
      <!-- Hero Section -->
      <div class="bg-white rounded-lg shadow">
        <div class="p-6 border-b border-gray-200">
          <h2 class="text-lg font-semibold text-gray-900">Hero Section</h2>
          <p class="text-sm text-gray-500 mt-1">The main banner at the top of the page</p>
        </div>
        <div class="p-6 space-y-5">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            <AdminFormField
              v-model="form.heroTitle"
              label="Hero Title (Line 1)"
              placeholder="Transform Your"
            />
            <AdminFormField
              v-model="form.heroTitleHighlight"
              label="Hero Title Highlight (Line 2)"
              placeholder="Outdoor Space"
              hint="This text will be highlighted with the gradient"
            />
          </div>
          <AdminFormField
            v-model="form.heroSubtitle"
            type="textarea"
            label="Hero Subtitle"
            :rows="2"
            placeholder="A compelling description of your services..."
          />
          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            <AdminImageUpload
              v-model="form.heroImage"
              label="Hero Image"
            />
            <AdminFormField
              v-model="form.heroCta"
              label="CTA Button Text"
              placeholder="Get Started"
            />
          </div>
        </div>
      </div>

      <!-- Services Section -->
      <div class="bg-white rounded-lg shadow">
        <div class="p-6 border-b border-gray-200">
          <h2 class="text-lg font-semibold text-gray-900">Services Section</h2>
          <p class="text-sm text-gray-500 mt-1">Showcase your service offerings</p>
        </div>
        <div class="p-6 space-y-5">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            <AdminFormField
              v-model="form.servicesSubtitle"
              label="Section Subtitle"
              placeholder="What We Offer"
            />
            <AdminFormField
              v-model="form.servicesTitle"
              label="Section Title"
              placeholder="Our Services"
            />
          </div>
          <AdminFormField
            v-model="form.servicesDescription"
            type="textarea"
            label="Section Description"
            :rows="2"
            placeholder="Brief intro to your services..."
          />
        </div>
      </div>

      <!-- About Preview Section -->
      <div class="bg-white rounded-lg shadow">
        <div class="p-6 border-b border-gray-200">
          <h2 class="text-lg font-semibold text-gray-900">About Preview Section</h2>
          <p class="text-sm text-gray-500 mt-1">A teaser about your company</p>
        </div>
        <div class="p-6 space-y-5">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            <AdminFormField
              v-model="form.aboutSubtitle"
              label="Section Subtitle"
              placeholder="About Us"
            />
            <AdminFormField
              v-model="form.aboutTitle"
              label="Section Title"
              placeholder="Why Choose Us"
            />
          </div>
          <AdminFormField
            v-model="form.aboutDescription"
            type="textarea"
            label="About Description"
            :rows="3"
            placeholder="Tell visitors about your company..."
          />
          <AdminImageUpload
            v-model="form.aboutImage"
            label="About Image"
          />
        </div>
      </div>

      <!-- Gallery Section -->
      <div class="bg-white rounded-lg shadow">
        <div class="p-6 border-b border-gray-200">
          <h2 class="text-lg font-semibold text-gray-900">Gallery Section</h2>
          <p class="text-sm text-gray-500 mt-1">Display your portfolio</p>
        </div>
        <div class="p-6 space-y-5">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            <AdminFormField
              v-model="form.gallerySubtitle"
              label="Section Subtitle"
              placeholder="Our Work"
            />
            <AdminFormField
              v-model="form.galleryTitle"
              label="Section Title"
              placeholder="Featured Projects"
            />
          </div>
          <AdminFormField
            v-model="form.galleryDescription"
            type="textarea"
            label="Section Description"
            :rows="2"
            placeholder="Brief intro to your projects..."
          />
        </div>
      </div>

      <!-- Testimonials Section -->
      <div class="bg-white rounded-lg shadow">
        <div class="p-6 border-b border-gray-200">
          <h2 class="text-lg font-semibold text-gray-900">Testimonials Section</h2>
          <p class="text-sm text-gray-500 mt-1">Customer reviews and feedback</p>
        </div>
        <div class="p-6 space-y-5">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            <AdminFormField
              v-model="form.testimonialsSubtitle"
              label="Section Subtitle"
              placeholder="Testimonials"
            />
            <AdminFormField
              v-model="form.testimonialsTitle"
              label="Section Title"
              placeholder="What Our Clients Say"
            />
          </div>
        </div>
      </div>

      <!-- CTA Section -->
      <div class="bg-white rounded-lg shadow">
        <div class="p-6 border-b border-gray-200">
          <h2 class="text-lg font-semibold text-gray-900">Call to Action Section</h2>
          <p class="text-sm text-gray-500 mt-1">Final prompt to contact you</p>
        </div>
        <div class="p-6 space-y-5">
          <AdminFormField
            v-model="form.ctaTitle"
            label="CTA Title"
            placeholder="Ready to Get Started?"
          />
          <AdminFormField
            v-model="form.ctaDescription"
            type="textarea"
            label="CTA Description"
            :rows="2"
            placeholder="Encourage visitors to take action..."
          />
          <AdminFormField
            v-model="form.ctaButtonText"
            label="CTA Button Text"
            placeholder="Get Your Free Quote"
          />
        </div>
      </div>
    </div>
  </div>
</template>
