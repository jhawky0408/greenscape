<script setup>
const { settings } = useSiteSettings()

const form = reactive({
  name: '',
  email: '',
  phone: '',
  service: '',
  message: ''
})

const isSubmitting = ref(false)
const submitSuccess = ref(false)
const submitError = ref('')

const serviceOptions = [
  'Landscape Design',
  'Lawn Care',
  'Hardscaping',
  'Irrigation Systems',
  'Planting & Gardens',
  'Other'
]

const handleSubmit = async () => {
  isSubmitting.value = true
  submitError.value = ''

  try {
    await $fetch('/api/contact', {
      method: 'POST',
      body: form
    })
    submitSuccess.value = true
    form.name = ''
    form.email = ''
    form.phone = ''
    form.service = ''
    form.message = ''
  } catch (error) {
    submitError.value = 'Something went wrong. Please try again.'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <div>
    <!-- Hero Section -->
    <section class="relative h-[50vh] min-h-[350px] flex items-center pt-20">
      <div class="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80"
          alt="Contact Us"
          class="w-full h-full object-cover"
        />
        <div class="absolute inset-0 bg-dark/80"></div>
      </div>
      <div class="relative container-custom text-center">
        <h1 class="display text-5xl md:text-6xl lg:text-7xl tracking-tight text-white mb-4" data-aos="fade-up">
          <span class="font-light">Contact </span>
          <span class="italic text-gradient-gold pr-1">Us</span>
        </h1>
        <p class="text-xl text-white/70 max-w-2xl mx-auto" data-aos="fade-up" data-aos-delay="100">
          Ready to transform your outdoor space? Get in touch for a free consultation.
        </p>
      </div>
    </section>

    <!-- Contact Section -->
    <section class="section-padding bg-dark">
      <div class="container-custom">
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <!-- Contact Info -->
          <div class="lg:col-span-1" data-aos="fade-right">
            <h2 class="display text-2xl md:text-3xl lg:text-4xl tracking-tight text-white mb-6">
              <span class="font-light">Get In </span>
              <span class="italic text-gradient-primary pr-1">Touch</span>
            </h2>
            <p class="text-white/60 mb-8">
              We'd love to hear from you. Our team is ready to answer all your questions.
            </p>

            <div class="space-y-6">
              <!-- Address -->
              <div class="flex items-start gap-4">
                <div class="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg class="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h3 class="text-white font-medium mb-1">Address</h3>
                  <p class="text-white/50 text-sm">{{ settings.address || '123 Garden Way, Portland, OR' }}</p>
                </div>
              </div>

              <!-- Phone -->
              <div class="flex items-start gap-4">
                <div class="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg class="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h3 class="text-white font-medium mb-1">Phone</h3>
                  <a :href="`tel:${settings.contactPhone}`" class="text-accent hover:text-accent-300 text-sm">
                    {{ settings.contactPhone || '(555) 123-4567' }}
                  </a>
                </div>
              </div>

              <!-- Email -->
              <div class="flex items-start gap-4">
                <div class="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg class="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 class="text-white font-medium mb-1">Email</h3>
                  <a :href="`mailto:${settings.contactEmail}`" class="text-accent hover:text-accent-300 text-sm">
                    {{ settings.contactEmail || 'info@greenscape.com' }}
                  </a>
                </div>
              </div>

              <!-- Hours -->
              <div class="flex items-start gap-4">
                <div class="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg class="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 class="text-white font-medium mb-1">Hours</h3>
                  <p class="text-white/50 text-sm">{{ settings.businessHours || 'Mon-Fri: 7am-6pm' }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Contact Form -->
          <div class="lg:col-span-2" data-aos="fade-left">
            <div class="bg-dark-50 rounded-2xl p-8 border border-white/5">
              <h2 class="display text-2xl md:text-3xl tracking-tight text-white mb-6">
                <span class="font-light">Request a Free </span>
                <span class="italic text-gradient-primary pr-1">Quote</span>
              </h2>

              <!-- Success Message -->
              <div v-if="submitSuccess" class="bg-accent/10 border border-accent/30 text-accent px-4 py-3 rounded-lg mb-6">
                <p class="font-medium">Thank you for your message!</p>
                <p class="text-sm opacity-70">We'll get back to you within 24 hours.</p>
              </div>

              <!-- Error Message -->
              <div v-if="submitError" class="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-lg mb-6">
                {{ submitError }}
              </div>

              <form @submit.prevent="handleSubmit" class="space-y-5">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label class="label-field">Name *</label>
                    <input
                      v-model="form.name"
                      type="text"
                      required
                      class="input-field"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label class="label-field">Email *</label>
                    <input
                      v-model="form.email"
                      type="email"
                      required
                      class="input-field"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label class="label-field">Phone</label>
                    <input
                      v-model="form.phone"
                      type="tel"
                      class="input-field"
                      placeholder="(555) 123-4567"
                    />
                  </div>
                  <div>
                    <label class="label-field">Service</label>
                    <select v-model="form.service" class="input-field">
                      <option value="">Select a service</option>
                      <option v-for="option in serviceOptions" :key="option" :value="option">
                        {{ option }}
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label class="label-field">Message *</label>
                  <textarea
                    v-model="form.message"
                    required
                    rows="4"
                    class="input-field"
                    placeholder="Tell us about your project..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  :disabled="isSubmitting"
                  class="btn-primary w-full md:w-auto"
                >
                  {{ isSubmitting ? 'Sending...' : 'Send Message' }}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
