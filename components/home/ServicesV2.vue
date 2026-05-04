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
    id: 1,
    title: 'Garden Design',
    subtitle: 'Creative Spaces',
    description: 'Transform your outdoor space with custom garden designs that blend artistry with nature. From intimate courtyards to sprawling estates, we create living artwork.',
    features: ['Custom plant selection', 'Seasonal color planning', '3D visualization', 'Irrigation design'],
    image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=1200&q=80',
    icon: 'garden',
    stats: { projects: '340+', rating: '4.9' }
  },
  {
    id: 2,
    title: 'Hardscaping',
    subtitle: 'Built to Last',
    description: 'Premium patios, walkways, retaining walls & outdoor structures crafted with precision. We use materials that weather beautifully over decades.',
    features: ['Natural stone work', 'Concrete finishing', 'Retaining walls', 'Outdoor kitchens'],
    image: 'https://images.unsplash.com/photo-1598902108854-10e335adac99?w=1200&q=80',
    icon: 'stone',
    stats: { projects: '520+', rating: '4.8' }
  },
  {
    id: 3,
    title: 'Lawn Care',
    subtitle: 'Year-Round Excellence',
    description: 'Comprehensive lawn programs that keep your landscape thriving through every season. Expert fertilization, aeration, and pest control services.',
    features: ['Weekly maintenance', 'Fertilization programs', 'Pest management', 'Seasonal cleanup'],
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200&q=80',
    icon: 'leaf',
    stats: { projects: '890+', rating: '5.0' }
  },
  {
    id: 4,
    title: 'Water Features',
    subtitle: 'Tranquil Escapes',
    description: 'From elegant fountains to natural ponds, we design and install water features that bring serenity and movement to your outdoor space.',
    features: ['Custom fountains', 'Koi ponds', 'Waterfalls', 'Stream design'],
    image: 'https://images.unsplash.com/photo-1558904541-efa843a96f01?w=1200&q=80',
    icon: 'water',
    stats: { projects: '180+', rating: '4.9' }
  },
]

const services = computed(() => props.content?.services || defaultServices)

const sectionData = computed(() => ({
  eyebrow: props.content?.servicesEyebrow || 'What We Do',
  title: props.content?.servicesTitle || 'Our',
  titleHighlight: props.content?.servicesTitleHighlight || 'Services',
  description: props.content?.servicesDescription || 'Comprehensive landscaping solutions tailored to your vision.'
}))

const activeIndex = ref(0)
const isTransitioning = ref(false)

const setActive = (index) => {
  if (index === activeIndex.value || isTransitioning.value) return
  isTransitioning.value = true
  activeIndex.value = index
  setTimeout(() => {
    isTransitioning.value = false
  }, 500)
}

const activeService = computed(() => services.value[activeIndex.value])

const formatNumber = (num) => {
  return String(num + 1).padStart(2, '0')
}
</script>

<template>
  <section class="relative py-24 lg:py-32 bg-[#0a0f0d] overflow-hidden">
    <!-- Background Elements -->
    <div class="absolute inset-0">
      <div class="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-emerald-950/20 to-transparent"></div>
      <div class="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/5 rounded-full blur-[150px]"></div>
    </div>

    <div class="relative container mx-auto px-6 lg:px-12">
      <!-- Section Header -->
      <div class="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
        <div>
          <div
            data-aos="fade-up"
            class="flex items-center gap-3 mb-4"
          >
            <span class="text-amber-400 text-sm font-medium tracking-widest uppercase">{{ sectionData.eyebrow }}</span>
            <div class="h-px w-12 bg-gradient-to-r from-amber-500 to-transparent"></div>
          </div>

          <h2
            data-aos="fade-up"
            data-aos-delay="100"
            class="display text-4xl md:text-5xl lg:text-6xl font-light text-white tracking-tight"
          >
            {{ sectionData.title }}
            <span class="italic text-gradient-gold">{{ sectionData.titleHighlight }}</span>
          </h2>
        </div>

        <p
          data-aos="fade-up"
          data-aos-delay="200"
          class="text-white/50 max-w-md lg:text-right"
        >
          {{ sectionData.description }}
        </p>
      </div>

      <!-- Main Content -->
      <div class="grid lg:grid-cols-12 gap-8 lg:gap-12">
        <!-- Services List -->
        <div class="lg:col-span-5 space-y-2" data-aos="fade-right">
          <button
            v-for="(service, index) in services"
            :key="service.id"
            @click="setActive(index)"
            :class="[
              'w-full text-left p-6 rounded-2xl transition-all duration-500 group',
              activeIndex === index
                ? 'bg-white/[0.08] border border-white/10'
                : 'hover:bg-white/[0.03] border border-transparent'
            ]"
          >
            <div class="flex items-start gap-6">
              <!-- Number -->
              <span
                :class="[
                  'text-4xl font-bold transition-colors duration-300',
                  activeIndex === index ? 'text-amber-400' : 'text-white/20 group-hover:text-white/40'
                ]"
              >
                {{ formatNumber(index) }}
              </span>

              <div class="flex-1 min-w-0">
                <div class="flex items-center gap-3 mb-2">
                  <h3
                    :class="[
                      'text-xl font-semibold transition-colors duration-300',
                      activeIndex === index ? 'text-white' : 'text-white/60 group-hover:text-white/80'
                    ]"
                  >
                    {{ service.title }}
                  </h3>
                  <svg
                    :class="[
                      'w-5 h-5 transition-all duration-300',
                      activeIndex === index ? 'text-amber-400 translate-x-0 opacity-100' : 'text-white/30 -translate-x-2 opacity-0'
                    ]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>

                <p
                  :class="[
                    'text-sm transition-colors duration-300',
                    activeIndex === index ? 'text-white/50' : 'text-white/30'
                  ]"
                >
                  {{ service.subtitle }}
                </p>

                <!-- Progress bar -->
                <div class="mt-4 h-0.5 bg-white/10 rounded-full overflow-hidden">
                  <div
                    :class="[
                      'h-full bg-gradient-to-r from-amber-500 to-emerald-500 transition-all duration-500',
                      activeIndex === index ? 'w-full' : 'w-0'
                    ]"
                  ></div>
                </div>
              </div>
            </div>
          </button>

          <!-- View All Link -->
          <NuxtLink
            to="/services"
            class="group flex items-center gap-3 p-6 text-amber-400 hover:text-amber-300 transition-colors"
          >
            <span class="text-4xl font-bold text-white/10">→</span>
            <div>
              <span class="font-medium">View all services</span>
              <p class="text-sm text-white/40">Explore our complete offerings</p>
            </div>
          </NuxtLink>
        </div>

        <!-- Service Detail -->
        <div class="lg:col-span-7" data-aos="fade-left">
          <div class="relative h-full min-h-[500px] lg:min-h-[600px]">
            <!-- Image -->
            <div class="relative h-[300px] lg:h-[400px] rounded-3xl overflow-hidden mb-8">
              <Transition name="fade" mode="out-in">
                <img
                  :key="activeService.id"
                  :src="activeService.image"
                  :alt="activeService.title"
                  class="absolute inset-0 w-full h-full object-cover"
                />
              </Transition>
              <div class="absolute inset-0 bg-gradient-to-t from-[#0a0f0d] via-transparent to-transparent"></div>

              <!-- Stats Overlay -->
              <div class="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                <div class="flex items-center gap-6">
                  <div class="px-4 py-2 rounded-full bg-black/50 backdrop-blur-sm">
                    <span class="text-white font-bold">{{ activeService.stats.projects }}</span>
                    <span class="text-white/60 text-sm ml-1">Projects</span>
                  </div>
                  <div class="flex items-center gap-1 px-4 py-2 rounded-full bg-black/50 backdrop-blur-sm">
                    <svg class="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                    <span class="text-white font-bold">{{ activeService.stats.rating }}</span>
                  </div>
                </div>
              </div>

              <!-- Service Icon Badge -->
              <div class="absolute top-6 right-6 w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                <svg v-if="activeService.icon === 'garden'" class="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
                <svg v-else-if="activeService.icon === 'stone'" class="w-8 h-8 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
                <svg v-else-if="activeService.icon === 'water'" class="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" />
                </svg>
                <svg v-else class="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
            </div>

            <!-- Content -->
            <Transition name="slide" mode="out-in">
              <div :key="activeService.id">
                <h3 class="display text-3xl lg:text-4xl font-light text-white mb-4">
                  <span class="text-white/40">{{ activeService.subtitle }}:</span>
                  <span class="italic text-gradient-gold ml-2">{{ activeService.title }}</span>
                </h3>

                <p class="text-white/60 text-lg leading-relaxed mb-8">
                  {{ activeService.description }}
                </p>

                <!-- Features -->
                <div class="grid grid-cols-2 gap-4 mb-8">
                  <div
                    v-for="feature in activeService.features"
                    :key="feature"
                    class="flex items-center gap-3"
                  >
                    <div class="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                      <svg class="w-3 h-3 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span class="text-white/70 text-sm">{{ feature }}</span>
                  </div>
                </div>

                <!-- CTA -->
                <NuxtLink
                  :to="`/services/${activeService.title.toLowerCase().replace(/\s+/g, '-')}`"
                  class="group inline-flex items-center gap-4"
                >
                  <span class="px-8 py-4 bg-gradient-to-r from-amber-500 to-yellow-500 text-[#0a0f0d] font-semibold rounded-full group-hover:from-amber-400 group-hover:to-yellow-400 transition-all">
                    Learn More
                  </span>
                  <div class="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center group-hover:border-amber-400/50 group-hover:bg-amber-400/10 transition-all">
                    <svg class="w-5 h-5 text-white group-hover:text-amber-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </NuxtLink>
              </div>
            </Transition>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.text-gradient-gold {
  background: linear-gradient(135deg, #d4af37 0%, #f5d76e 50%, #d4af37 100%);
  background-size: 200% 200%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Fade transition */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.4s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* Slide transition */
.slide-enter-active,
.slide-leave-active {
  transition: all 0.4s ease;
}

.slide-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

.slide-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}
</style>
