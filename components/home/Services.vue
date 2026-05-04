<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  content: {
    type: Object,
    default: () => ({})
  }
})

const defaultServices = [
  {
    title: 'Garden Design',
    subtitle: 'Creative Spaces',
    description: 'Transform your outdoor space with custom garden designs that blend artistry with nature. From intimate courtyards to sprawling estates.',
    image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&q=80',
    icon: 'garden',
    stats: { projects: '340+', rating: '4.9' }
  },
  {
    title: 'Hardscaping',
    subtitle: 'Built to Last',
    description: 'Premium patios, walkways, retaining walls & outdoor structures crafted with precision. Materials that weather beautifully over decades.',
    image: 'https://images.unsplash.com/photo-1598902108854-10e335adac99?w=800&q=80',
    icon: 'stone',
    stats: { projects: '520+', rating: '4.8' }
  },
  {
    title: 'Lawn & Maintenance',
    subtitle: 'Year-Round Care',
    description: 'Comprehensive lawn programs that keep your landscape thriving through every season. Fertilization, aeration, pest control & more.',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80',
    icon: 'leaf',
    featured: true,
    stats: { projects: '890+', rating: '5.0' }
  }
]

const services = computed(() => props.content?.services || defaultServices)

const sectionData = computed(() => ({
  eyebrow: props.content?.servicesEyebrow || 'What We Do',
  title: props.content?.servicesTitle || 'Landscaping',
  titleHighlight: props.content?.servicesTitleHighlight || 'Services',
  description: props.content?.servicesDescription || 'From concept to completion, we deliver exceptional outdoor transformations that elevate your property and lifestyle.'
}))

const activeIndex = ref(0)

const setActive = (index) => {
  activeIndex.value = index
}
</script>

<template>
  <section class="relative py-24 lg:py-32 bg-[#0a0f0d] overflow-hidden">
    <!-- Background Elements -->
    <div class="absolute inset-0">
      
      <!-- Grid pattern overlay -->
      <div class="absolute inset-0 opacity-[0.02]" 
           style="background-image: linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px); background-size: 60px 60px;">
      </div>
    </div>

    <div class="relative container mx-auto px-6 lg:px-12">
      <!-- Section Header -->
      <div class="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
        <div class="max-w-2xl">
          <!-- Eyebrow -->
          <div
            data-aos="fade-up"
            class="flex items-center gap-3 mb-6"
          >
            <div class="h-px w-12 bg-gradient-to-r from-amber-500 to-transparent"></div>
            <span class="text-amber-400 text-sm font-medium tracking-widest uppercase">{{ sectionData.eyebrow }}</span>
          </div>

          <!-- Title -->
          <h2
            data-aos="fade-up"
            data-aos-delay="100"
            class="display text-4xl md:text-5xl lg:text-6xl font-light text-white tracking-tight"
          >
            {{ sectionData.title }}
            <span class="italic text-gradient-primary pr-1">
              {{ sectionData.titleHighlight }}
            </span>
          </h2>
        </div>

        <!-- Description with decorative element -->
        <div
          data-aos="fade-up"
          data-aos-delay="200"
          class="max-w-md"
        >
          <p class="text-white/50 leading-relaxed">
            {{ sectionData.description }}
          </p>
          <NuxtLink 
            to="/services" 
            class="inline-flex items-center gap-2 mt-4 text-amber-400 hover:text-amber-300 transition-colors group"
          >
            <span class="text-sm font-medium">View all services</span>
            <svg class="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </NuxtLink>
        </div>
      </div>

      <!-- Services Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        <div
          v-for="(service, index) in services"
          :key="service.title"
          data-aos="fade-up"
          :data-aos-delay="300 + index * 100"
          class="group relative"
          @mouseenter="setActive(index)"
        >
          <!-- Image-based Card -->
          <template v-if="!service.featured">
            <div class="relative h-[480px] rounded-3xl overflow-hidden cursor-pointer">
              <!-- Image -->
              <img
                :src="service.image"
                :alt="service.title"
                class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              <!-- Gradient Overlays -->
              <div class="absolute inset-0 bg-gradient-to-t from-[#0a0f0d] via-[#0a0f0d]/40 to-transparent"></div>
              <div class="absolute inset-0 bg-[#0a0f0d]/20 group-hover:bg-transparent transition-colors duration-500"></div>
              
              <!-- Decorative corner accent -->
              <div class="absolute top-6 left-6 w-12 h-12">
                <svg class="w-full h-full text-white/10 group-hover:text-amber-400/30 transition-colors duration-500" viewBox="0 0 48 48" fill="none">
                  <path d="M0 0V48H4V4H48V0H0Z" fill="currentColor"/>
                </svg>
              </div>

              <!-- Content -->
              <div class="absolute inset-x-0 bottom-0 p-8">
                <!-- Service icon -->
                <div class="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 flex items-center justify-center mb-5 group-hover:bg-amber-500/20 group-hover:border-amber-500/30 transition-all duration-500">
                  <svg v-if="service.icon === 'garden'" class="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                  <svg v-else-if="service.icon === 'stone'" class="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                  <svg v-else class="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>

                <!-- Subtitle -->
                <span class="text-amber-400 text-sm font-medium tracking-wider uppercase mb-2 block">
                  {{ service.subtitle }}
                </span>

                <!-- Title -->
                <h3 class="text-2xl font-light italic display text-white mb-3">
                  {{ service.title }}
                </h3>

                <!-- Description - revealed on hover -->
                <p class="text-white/60 text-sm leading-relaxed mb-5 max-h-0 overflow-hidden group-hover:max-h-24 transition-all duration-500">
                  {{ service.description }}
                </p>

                <!-- Stats row -->
                <div class="flex items-center gap-6 pt-5 border-t border-white/10">
                  <div>
                    <span class="text-white font-bold">{{ service.stats.projects }}</span>
                    <span class="text-white/40 text-sm ml-1">Projects</span>
                  </div>
                  <div class="flex items-center gap-1">
                    <svg class="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                    <span class="text-white font-bold">{{ service.stats.rating }}</span>
                  </div>
                </div>
              </div>

              <!-- Hover arrow indicator -->
              <div class="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/0 border border-white/0 flex items-center justify-center group-hover:bg-white/10 group-hover:border-white/20 transition-all duration-500">
                <svg class="w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-all duration-500 -translate-x-2 group-hover:translate-x-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </div>
          </template>

          <!-- Featured Card (Glassmorphism) -->
          <template v-else>
            <div class="relative h-[480px] rounded-3xl overflow-hidden cursor-pointer">
              <!-- Animated gradient background -->
              <div class="absolute inset-0 bg-gradient-to-br from-emerald-900/40 via-[#0a0f0d] to-amber-900/30"></div>
              
              <!-- Glassmorphism card -->
              <div class="absolute inset-0 p-8 flex flex-col backdrop-blur-sm border border-white/10 rounded-3xl bg-white/[0.02]">
                <!-- Decorative orb -->
                <div class="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br from-amber-500/20 to-emerald-500/20 rounded-full blur-3xl"></div>
                
                <!-- Icon badge -->
                <div class="relative mb-8">
                  <div class="w-20 h-20 rounded-3xl bg-gradient-to-br from-amber-500/20 to-emerald-500/20 border border-amber-500/30 flex items-center justify-center">
                    <svg class="w-10 h-10 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <!-- Pulse ring -->
                  <div class="absolute inset-0 w-20 h-20 rounded-3xl border border-amber-500/50 animate-ping opacity-20"></div>
                </div>

                <!-- Content -->
                <div class="flex-1">
                  <span class="text-emerald-400 text-sm font-medium tracking-wider uppercase mb-3 block">
                    {{ service.subtitle }}
                  </span>
                  <h3 class="text-3xl font-light display italic text-white mb-4">
                    {{ service.title }}
                  </h3>
                  <p class="text-white/50 leading-relaxed">
                    {{ service.description }}
                  </p>
                </div>

                <!-- Stats & CTA -->
                <div class="mt-auto">
                  <!-- Stats -->
                  <div class="flex items-center gap-6 mb-6">
                    <div class="flex items-center gap-2">
                      <div class="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center">
                        <svg class="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span class="text-white/70 text-sm">{{ service.stats.projects }} completed</span>
                    </div>
                    <div class="flex items-center gap-1">
                      <svg class="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                      <span class="text-white font-semibold">{{ service.stats.rating }}</span>
                    </div>
                  </div>

                  <!-- CTA Button -->
                  <NuxtLink 
                    to="/services/maintenance" 
                    class="group/btn flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-amber-500/10 hover:border-amber-500/30 transition-all duration-300"
                  >
                    <span class="text-white font-medium">Explore service</span>
                    <div class="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center group-hover/btn:bg-amber-400 transition-colors">
                      <svg class="w-5 h-5 text-[#0a0f0d]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </NuxtLink>
                </div>
              </div>
            </div>
          </template>
        </div>
      </div>

      <!-- Bottom Navigation -->
      <div
        data-aos="fade-up"
        data-aos-delay="600"
        class="flex items-center justify-between mt-12 pt-8 border-t border-white/10"
      >
        <!-- Pagination Dots -->
        <div class="flex items-center gap-3">
          <button
            v-for="(_, index) in services"
            :key="index"
            @click="setActive(index)"
            :class="[
              'transition-all duration-300',
              activeIndex === index 
                ? 'w-8 h-2 rounded-full bg-amber-400' 
                : 'w-2 h-2 rounded-full bg-white/30 hover:bg-white/50'
            ]"
          />
        </div>

        <!-- Navigation Arrows -->
        <div class="flex items-center gap-3">
          <button 
            class="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/50 hover:text-white hover:border-white/40 transition-colors"
            @click="activeIndex = activeIndex > 0 ? activeIndex - 1 : services.length - 1"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button 
            class="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/50 hover:text-white hover:border-white/40 transition-colors"
            @click="activeIndex = activeIndex < services.length - 1 ? activeIndex + 1 : 0"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

