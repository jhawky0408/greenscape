<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  content: {
    type: Object,
    default: () => ({})
  }
})

const aboutData = computed(() => ({
  eyebrow: props.content?.aboutEyebrow || 'Our Story',
  title: props.content?.aboutTitle || "Crafting Living",
  titleHighlight: props.content?.aboutTitleHighlight || "Masterpieces",
  description: props.content?.aboutDescription || 'For over 15 years, we\'ve transformed ordinary spaces into extraordinary outdoor sanctuaries. Our approach combines horticultural expertise with artistic vision.',
  secondaryText: props.content?.aboutSecondaryText || 'Every project begins with understanding your lifestyle, preferences, and the unique characteristics of your property.',
  image: props.content?.aboutImage || 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80',
}))

// Timeline milestones
const timeline = [
  { year: '2008', title: 'Founded', description: 'Started with a passion for creating beautiful outdoor spaces' },
  { year: '2012', title: 'First Award', description: 'Recognized for excellence in sustainable landscape design' },
  { year: '2016', title: 'Expansion', description: 'Grew our team to serve the entire metropolitan area' },
  { year: '2020', title: '2000+ Projects', description: 'Milestone of transforming over 2000 properties' },
  { year: '2024', title: 'Industry Leaders', description: 'Named top landscape design firm in the region' },
]

// Core values
const values = [
  { icon: 'leaf', title: 'Sustainability', description: 'Eco-friendly practices in every project' },
  { icon: 'heart', title: 'Passion', description: 'Love for what we do shows in our work' },
  { icon: 'users', title: 'Collaboration', description: 'Your vision guides our designs' },
  { icon: 'star', title: 'Excellence', description: 'Uncompromising quality standards' },
]

// Animated stats
const stats = ref([
  { value: 0, target: 15, suffix: '+', label: 'Years Experience' },
  { value: 0, target: 2847, suffix: '', label: 'Projects Completed' },
  { value: 0, target: 156, suffix: '', label: 'Awards Won' },
  { value: 0, target: 98, suffix: '%', label: 'Client Retention' },
])

const statsVisible = ref(false)

const animateStats = () => {
  if (statsVisible.value) return
  statsVisible.value = true

  stats.value.forEach((stat, index) => {
    const duration = 2000
    const steps = 60
    const increment = stat.target / steps
    let current = 0

    setTimeout(() => {
      const interval = setInterval(() => {
        current += increment
        if (current >= stat.target) {
          stats.value[index].value = stat.target
          clearInterval(interval)
        } else {
          stats.value[index].value = Math.floor(current)
        }
      }, duration / steps)
    }, index * 100)
  })
}

// Horizontal scroll for values
const valuesContainer = ref(null)
const scrollLeft = ref(0)

const handleValuesScroll = () => {
  if (valuesContainer.value) {
    scrollLeft.value = valuesContainer.value.scrollLeft
  }
}

// Intersection observer for stats animation
onMounted(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateStats()
        }
      })
    },
    { threshold: 0.3 }
  )

  const statsSection = document.querySelector('.stats-section')
  if (statsSection) {
    observer.observe(statsSection)
  }
})
</script>

<template>
  <section class="relative bg-[#0a0f0d] overflow-hidden">
    <!-- Hero Image Section -->
    <div class="relative h-[70vh] min-h-[500px]">
      <div class="absolute inset-0">
        <img
          :src="aboutData.image"
          :alt="aboutData.title"
          class="w-full h-full object-cover"
        />
        <div class="absolute inset-0 bg-gradient-to-b from-[#0a0f0d]/40 via-[#0a0f0d]/60 to-[#0a0f0d]"></div>
        <div class="absolute inset-0 bg-gradient-to-r from-[#0a0f0d]/80 via-transparent to-[#0a0f0d]/80"></div>
      </div>

      <!-- Centered Content -->
      <div class="absolute inset-0 flex items-center justify-center">
        <div class="text-center max-w-4xl px-6">
          <div
            data-aos="fade-up"
            class="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-amber-500/30 bg-amber-500/10 backdrop-blur-sm mb-8"
          >
            <span class="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
            <span class="text-amber-400 text-sm font-medium tracking-widest uppercase">{{ aboutData.eyebrow }}</span>
          </div>

          <h2
            data-aos="fade-up"
            data-aos-delay="100"
            class="display text-5xl md:text-6xl lg:text-7xl xl:text-8xl tracking-tight mb-6"
          >
            <span class="font-extralight text-white">{{ aboutData.title }}</span>
            <br />
            <span class="italic font-light text-gradient-gold">{{ aboutData.titleHighlight }}</span>
          </h2>

          <p
            data-aos="fade-up"
            data-aos-delay="200"
            class="text-xl md:text-2xl text-white/60 font-light max-w-2xl mx-auto"
          >
            {{ aboutData.description }}
          </p>
        </div>
      </div>

      <!-- Scroll Indicator -->
      <div class="absolute bottom-8 left-1/2 -translate-x-1/2" data-aos="fade-up" data-aos-delay="400">
        <div class="flex flex-col items-center gap-2">
          <span class="text-white/30 text-xs uppercase tracking-widest">Explore</span>
          <div class="w-6 h-10 rounded-full border border-white/20 flex justify-center pt-2">
            <div class="w-1 h-3 rounded-full bg-amber-400 animate-bounce"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- Stats Section -->
    <div class="stats-section relative py-20 border-y border-white/10">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div
            v-for="(stat, index) in stats"
            :key="stat.label"
            data-aos="fade-up"
            :data-aos-delay="index * 100"
            class="text-center"
          >
            <div class="text-5xl lg:text-6xl font-bold text-white mb-2 tabular-nums">
              {{ stat.value }}{{ stat.suffix }}
            </div>
            <div class="text-white/40 text-sm uppercase tracking-wider">{{ stat.label }}</div>
          </div>
        </div>
      </div>

      <!-- Decorative Lines -->
      <div class="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-white/5 to-transparent"></div>
      <div class="absolute top-0 left-2/4 w-px h-full bg-gradient-to-b from-transparent via-white/5 to-transparent"></div>
      <div class="absolute top-0 left-3/4 w-px h-full bg-gradient-to-b from-transparent via-white/5 to-transparent"></div>
    </div>

    <!-- Timeline Section -->
    <div class="relative py-24 lg:py-32">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="text-center mb-16">
          <h3
            data-aos="fade-up"
            class="display text-3xl md:text-4xl lg:text-5xl font-light text-white mb-4"
          >
            Our <span class="italic text-gradient-gold">Journey</span>
          </h3>
          <p data-aos="fade-up" data-aos-delay="100" class="text-white/50 max-w-xl mx-auto">
            From humble beginnings to industry leaders, every step has shaped who we are today.
          </p>
        </div>

        <!-- Timeline -->
        <div class="relative">
          <!-- Timeline Line -->
          <div class="absolute left-4 lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-amber-500/50 via-emerald-500/50 to-amber-500/50"></div>

          <div class="space-y-12 lg:space-y-24">
            <div
              v-for="(item, index) in timeline"
              :key="item.year"
              :data-aos="index % 2 === 0 ? 'fade-right' : 'fade-left'"
              :data-aos-delay="index * 100"
              :class="[
                'relative flex items-center gap-8 lg:gap-0',
                index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              ]"
            >
              <!-- Year Badge -->
              <div class="absolute left-0 lg:left-1/2 lg:-translate-x-1/2 w-8 h-8 rounded-full bg-[#0a0f0d] border-2 border-amber-500 flex items-center justify-center z-10">
                <div class="w-3 h-3 rounded-full bg-amber-500"></div>
              </div>

              <!-- Content -->
              <div :class="['lg:w-1/2 pl-16 lg:pl-0', index % 2 === 0 ? 'lg:pr-16 lg:text-right' : 'lg:pl-16']">
                <div class="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/[0.08] transition-colors">
                  <span class="text-amber-400 text-3xl font-bold">{{ item.year }}</span>
                  <h4 class="text-white text-xl font-semibold mt-2 mb-2">{{ item.title }}</h4>
                  <p class="text-white/50">{{ item.description }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Values Section -->
    <div class="relative py-24 lg:py-32 bg-gradient-to-b from-transparent via-emerald-950/20 to-transparent">
      <div class="container mx-auto px-6 lg:px-12">
        <div class="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12">
          <div>
            <h3
              data-aos="fade-up"
              class="display text-3xl md:text-4xl lg:text-5xl font-light text-white mb-4"
            >
              What We <span class="italic text-gradient-gold">Believe</span>
            </h3>
            <p data-aos="fade-up" data-aos-delay="100" class="text-white/50 max-w-xl">
              Our core values guide every decision we make and every project we take on.
            </p>
          </div>

          <NuxtLink
            to="/about"
            data-aos="fade-up"
            data-aos-delay="200"
            class="group inline-flex items-center gap-3 text-amber-400 hover:text-amber-300 transition-colors"
          >
            <span class="font-medium">Learn more about us</span>
            <svg class="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </NuxtLink>
        </div>

        <!-- Values Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            v-for="(value, index) in values"
            :key="value.title"
            data-aos="fade-up"
            :data-aos-delay="index * 100"
            class="group relative p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] hover:border-emerald-500/30 transition-all duration-500"
          >
            <!-- Icon -->
            <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 border border-emerald-500/20 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-emerald-500/40 transition-all duration-500">
              <svg v-if="value.icon === 'leaf'" class="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
              <svg v-else-if="value.icon === 'heart'" class="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              <svg v-else-if="value.icon === 'users'" class="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
              <svg v-else class="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
              </svg>
            </div>

            <h4 class="text-white text-xl font-semibold mb-3">{{ value.title }}</h4>
            <p class="text-white/50 leading-relaxed">{{ value.description }}</p>

            <!-- Decorative corner -->
            <div class="absolute top-4 right-4 w-8 h-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <svg viewBox="0 0 32 32" class="w-full h-full text-emerald-500/30">
                <path fill="currentColor" d="M32 0v8h-2V2H24V0h8zM0 24v8h8v-2H2v-6H0z" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- CTA Section -->
    <div class="relative py-24">
      <div class="container mx-auto px-6 lg:px-12">
        <div
          data-aos="fade-up"
          class="relative rounded-3xl overflow-hidden"
        >
          <!-- Background -->
          <div class="absolute inset-0 bg-gradient-to-r from-amber-500/20 via-emerald-500/10 to-amber-500/20"></div>
          <div class="absolute inset-0 backdrop-blur-3xl"></div>

          <!-- Content -->
          <div class="relative px-8 py-16 lg:px-16 lg:py-20 text-center">
            <h3 class="display text-3xl md:text-4xl lg:text-5xl font-light text-white mb-6">
              Ready to Transform Your <span class="italic text-gradient-gold">Space</span>?
            </h3>
            <p class="text-white/60 text-lg max-w-2xl mx-auto mb-10">
              Let's discuss how we can bring your outdoor vision to life. Our team is ready to create something extraordinary for you.
            </p>
            <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
              <NuxtLink
                to="/contact"
                class="group px-10 py-5 bg-white text-[#0a0f0d] font-semibold text-lg rounded-full hover:bg-amber-400 transition-colors"
              >
                <span class="flex items-center gap-3">
                  Start Your Project
                  <svg class="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </NuxtLink>
              <NuxtLink
                to="/projects"
                class="px-10 py-5 border border-white/20 text-white font-medium rounded-full hover:bg-white/10 transition-colors"
              >
                View Our Work
              </NuxtLink>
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
  background-size: 200% 200%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: shimmer 3s ease-in-out infinite;
}

@keyframes shimmer {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}
</style>
