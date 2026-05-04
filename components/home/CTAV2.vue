<script setup>
import { ref } from 'vue'

const props = defineProps({
  content: {
    type: Object,
    default: () => ({})
  }
})

// Quick form
const form = ref({
  name: '',
  email: '',
  phone: '',
  service: '',
  message: ''
})

const services = [
  'Garden Design',
  'Hardscaping',
  'Lawn Care',
  'Water Features',
  'Full Property',
  'Other'
]

const isSubmitting = ref(false)
const isSubmitted = ref(false)

const handleSubmit = async () => {
  isSubmitting.value = true
  // Simulate submission
  await new Promise(resolve => setTimeout(resolve, 1500))
  isSubmitting.value = false
  isSubmitted.value = true
}

// Contact methods
const contactMethods = [
  {
    icon: 'phone',
    label: 'Call Us',
    value: '(555) 123-4567',
    href: 'tel:5551234567',
    description: 'Mon-Fri, 8am-6pm'
  },
  {
    icon: 'email',
    label: 'Email Us',
    value: 'hello@landscape.com',
    href: 'mailto:hello@landscape.com',
    description: 'We reply within 24h'
  },
  {
    icon: 'location',
    label: 'Visit Us',
    value: '123 Garden Way',
    href: '#',
    description: 'Los Angeles, CA'
  }
]
</script>

<template>
  <section class="relative py-24 lg:py-32 bg-[#0a0f0d] overflow-hidden">
    <!-- Background Elements -->
    <div class="absolute inset-0">
      <div class="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-amber-950/20 to-transparent"></div>
      <div class="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[150px]"></div>
      <div class="absolute top-1/4 right-1/4 w-[300px] h-[300px] bg-amber-500/5 rounded-full blur-[100px]"></div>
    </div>

    <!-- Grid Pattern -->
    <div class="absolute inset-0 opacity-[0.02]"
         style="background-image: linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px); background-size: 80px 80px;">
    </div>

    <div class="relative container mx-auto px-6 lg:px-12">
      <div class="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <!-- Left Content -->
        <div>
          <!-- Eyebrow -->
          <div data-aos="fade-up" class="flex items-center gap-3 mb-6">
            <div class="w-12 h-px bg-gradient-to-r from-amber-500 to-transparent"></div>
            <span class="text-amber-400 text-sm font-medium tracking-widest uppercase">Start Your Project</span>
          </div>

          <!-- Heading -->
          <h2
            data-aos="fade-up"
            data-aos-delay="100"
            class="display text-4xl md:text-5xl lg:text-6xl tracking-tight mb-6"
          >
            <span class="font-extralight text-white">Let's Create</span>
            <br />
            <span class="font-extralight text-white">Something </span>
            <span class="italic font-light text-gradient-gold">Beautiful</span>
          </h2>

          <!-- Description -->
          <p
            data-aos="fade-up"
            data-aos-delay="200"
            class="text-white/50 text-lg leading-relaxed mb-10 max-w-md"
          >
            Ready to transform your outdoor space? Get in touch with our team for a free consultation and personalized quote.
          </p>

          <!-- Contact Methods -->
          <div data-aos="fade-up" data-aos-delay="300" class="space-y-4 mb-10">
            <a
              v-for="method in contactMethods"
              :key="method.label"
              :href="method.href"
              class="group flex items-center gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] hover:border-amber-500/20 transition-all duration-300"
            >
              <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500/20 to-amber-500/5 border border-amber-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <svg v-if="method.icon === 'phone'" class="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <svg v-else-if="method.icon === 'email'" class="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <svg v-else class="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div class="flex-1">
                <div class="text-white font-medium">{{ method.value }}</div>
                <div class="text-white/40 text-sm">{{ method.description }}</div>
              </div>
              <svg class="w-5 h-5 text-white/20 group-hover:text-amber-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>

          <!-- Trust Badges -->
          <div data-aos="fade-up" data-aos-delay="400" class="flex flex-wrap gap-6">
            <div class="flex items-center gap-2">
              <div class="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center">
                <svg class="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span class="text-white/50 text-sm">Free Estimates</span>
            </div>
            <div class="flex items-center gap-2">
              <div class="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center">
                <svg class="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span class="text-white/50 text-sm">Licensed & Insured</span>
            </div>
            <div class="flex items-center gap-2">
              <div class="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center">
                <svg class="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span class="text-white/50 text-sm">5-Year Warranty</span>
            </div>
          </div>
        </div>

        <!-- Right - Form -->
        <div data-aos="fade-left" data-aos-delay="200">
          <div class="relative">
            <!-- Decorative -->
            <div class="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-amber-500/20 to-transparent rounded-full blur-2xl"></div>
            <div class="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-br from-emerald-500/10 to-transparent rounded-full blur-2xl"></div>

            <!-- Form Card -->
            <div class="relative bg-white/[0.03] backdrop-blur-sm border border-white/10 rounded-3xl p-8 lg:p-10">
              <div v-if="!isSubmitted">
                <h3 class="text-2xl font-semibold text-white mb-2">Get Your Free Quote</h3>
                <p class="text-white/50 mb-8">Fill out the form and we'll get back to you within 24 hours.</p>

                <form @submit.prevent="handleSubmit" class="space-y-5">
                  <div class="grid grid-cols-2 gap-4">
                    <div>
                      <label class="block text-white/60 text-sm mb-2">Name</label>
                      <input
                        v-model="form.name"
                        type="text"
                        required
                        placeholder="John Doe"
                        class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label class="block text-white/60 text-sm mb-2">Phone</label>
                      <input
                        v-model="form.phone"
                        type="tel"
                        placeholder="(555) 000-0000"
                        class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label class="block text-white/60 text-sm mb-2">Email</label>
                    <input
                      v-model="form.email"
                      type="email"
                      required
                      placeholder="john@example.com"
                      class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label class="block text-white/60 text-sm mb-2">Service Interested In</label>
                    <select
                      v-model="form.service"
                      class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 outline-none transition-all appearance-none cursor-pointer"
                    >
                      <option value="" disabled class="bg-[#0a0f0d]">Select a service</option>
                      <option v-for="service in services" :key="service" :value="service" class="bg-[#0a0f0d]">
                        {{ service }}
                      </option>
                    </select>
                  </div>

                  <div>
                    <label class="block text-white/60 text-sm mb-2">Message (Optional)</label>
                    <textarea
                      v-model="form.message"
                      rows="3"
                      placeholder="Tell us about your project..."
                      class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 outline-none transition-all resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    :disabled="isSubmitting"
                    class="w-full py-4 bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-[#0a0f0d] font-semibold rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    <svg v-if="isSubmitting" class="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>{{ isSubmitting ? 'Sending...' : 'Get My Free Quote' }}</span>
                    <svg v-if="!isSubmitting" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </button>
                </form>

                <p class="text-white/30 text-xs text-center mt-4">
                  By submitting, you agree to our Privacy Policy and Terms of Service.
                </p>
              </div>

              <!-- Success State -->
              <div v-else class="text-center py-8">
                <div class="w-20 h-20 mx-auto mb-6 rounded-full bg-emerald-500/20 flex items-center justify-center">
                  <svg class="w-10 h-10 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 class="text-2xl font-semibold text-white mb-2">Thank You!</h3>
                <p class="text-white/50 mb-6">We've received your request and will be in touch within 24 hours.</p>
                <button
                  @click="isSubmitted = false; form = { name: '', email: '', phone: '', service: '', message: '' }"
                  class="text-amber-400 hover:text-amber-300 font-medium transition-colors"
                >
                  Submit Another Request
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.text-gradient-gold {
  background: linear-gradient(135deg, #d4af37 0%, #f5d76e 50%, #d4af37 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Fix select arrow */
select {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23ffffff50'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 1rem center;
  background-size: 1.25rem;
}
</style>
