<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  content: {
    type: Object,
    default: () => ({})
  }
})

// Parallax scroll effect
const scrollY = ref(0)
const parallaxOffset = computed(() => scrollY.value * 0.5)

const handleScroll = () => {
  scrollY.value = window.scrollY
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

const heroData = computed(() => ({
  title: props.content?.heroTitle || 'Transform Your',
  titleHighlight: props.content?.heroTitleHighlight || 'Outdoor Paradise',
  subtitle: props.content?.heroSubtitle || 'Award-winning landscape design that brings your vision to life. From concept to creation, we craft living masterpieces that evolve with the seasons.',
  image: props.content?.heroImage || 'https://images.unsplash.com/photo-1558904541-efa843a96f01?w=1920&q=80',
}))

const stats = ref([
  { icon: 'leaf', label: 'Gardens Created', value: 2847, suffix: '+', current: 0 },
  { icon: 'award', label: 'Design Awards', value: 156, suffix: '', current: 0 },
  { icon: 'star', label: 'Client Rating', value: 4.9, suffix: '/5', current: 0, decimal: true },
])

const features = [
  { icon: 'palette', text: 'Custom Design' },
  { icon: 'clock', text: 'On-Time Delivery' },
  { icon: 'shield', text: '5-Year Warranty' },
]

// Animated counter
const animateStats = () => {
  stats.value.forEach((stat, index) => {
    const duration = 2000
    const steps = 60
    const increment = stat.value / steps
    let current = 0
    
    setTimeout(() => {
      const interval = setInterval(() => {
        current += increment
        if (current >= stat.value) {
          stats.value[index].current = stat.value
          clearInterval(interval)
        } else {
          stats.value[index].current = stat.decimal ? Math.round(current * 10) / 10 : Math.floor(current)
        }
      }, duration / steps)
    }, index * 200)
  })
}

const isLoaded = ref(false)

onMounted(() => {
  setTimeout(() => {
    isLoaded.value = true
    animateStats()
  }, 100)
})
</script>

<template>
  <section class="relative min-h-screen overflow-hidden bg-[#0a0f0d]">
    <!-- Animated Background Orbs -->
    <div class="absolute inset-0 overflow-hidden">
      <div class="orb orb-1"></div>
      <div class="orb orb-2"></div>
      <div class="orb orb-3"></div>
    </div>

    <!-- Background Image with Parallax Effect -->
    <div class="absolute inset-0 overflow-hidden">
      <img
        :src="heroData.image"
        :alt="heroData.title"
        class="w-full h-[120%] object-cover object-center"
        :style="{ transform: `translateY(${parallaxOffset}px)` }"
      />
      <!-- Multi-layer gradient overlay for depth -->
      <div class="absolute inset-0 bg-gradient-to-br from-[#0a0f0d] via-[#0a0f0d]/5 to-transparent"></div>
      <div class="absolute inset-0 bg-gradient-to-r from-[#0a0f0d] via-[#0a0f0d]/45 to-[#0a0f0d]/10"></div>
      <!-- Noise texture overlay -->
      <div class="absolute inset-0 opacity-[0.03] mix-blend-overlay" 
           style="background-image: url('data:image/svg+xml,%3Csvg viewBox=%220 0 256 256%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22/%3E%3C/svg%3E');">
      </div>
    </div>

    <!-- Floating Decorative Elements -->
    <div class="absolute top-1/4 right-1/4 w-64 h-64 opacity-20">
      <svg viewBox="0 0 200 200" class="w-full h-full animate-spin-slow">
        <defs>
          <linearGradient id="leafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#d4af37;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#22c55e;stop-opacity:1" />
          </linearGradient>
        </defs>
        <circle cx="100" cy="100" r="80" fill="none" stroke="url(#leafGrad)" stroke-width="0.5" stroke-dasharray="4 6"/>
      </svg>
    </div>

    <!-- Main Content -->
    <div class="relative z-10 min-h-screen flex items-center py-24">
      <div class="container mx-auto px-6 lg:px-12 py-32">
        <div class="grid lg:grid-cols-12 gap-12 items-center">
          
          <!-- Left Content -->
          <div class="lg:col-span-7 space-y-8">
            <!-- Eyebrow Tag -->
            <div 
              :class="['inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-500/30 bg-amber-500/10 backdrop-blur-sm transition-all duration-700', isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4']"
            >
              <span class="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
              <span class="text-amber-400 text-sm font-medium tracking-wider uppercase">Premium Landscaping</span>
            </div>

            <!-- Main Headline -->
            <h1 class="display pace-y-2">
              <span
                :class="['display block text-5xl md:text-6xl lg:text-7xl font-light text-white/90 tracking-tight transition-all duration-700 delay-100', isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8']"
              >
                {{ heroData.title }}
              </span>
              <span
                :class="['mr-2 display italic block text-5xl md:text-6xl lg:text-7xl transition-all duration-700 delay-200', isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8']"
              >
                <span class="text-gradient-gold pr-2">
                  {{ heroData.titleHighlight }}
                </span>
              </span>
            </h1>

            <!-- Subtitle with decorative line -->
            <div 
              :class="['flex gap-6 transition-all duration-700 delay-300', isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8']"
            >
              <div class="hidden md:block w-px bg-gradient-to-b from-amber-400/50 to-transparent"></div>
              <p class="text-lg text-white/60 max-w-xl leading-relaxed">
                {{ heroData.subtitle }}
              </p>
            </div>

            <!-- CTA Buttons -->
            <div 
              :class="['flex flex-wrap gap-4 pt-4 transition-all duration-700 delay-[400ms]', isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8']"
            >
              <NuxtLink 
                to="/services" 
                class="group relative px-8 py-4 bg-gradient-to-r from-amber-500 to-yellow-500 rounded-full overflow-hidden"
              >
                <span class="relative z-10 flex items-center gap-2 text-[#0a0f0d] font-semibold">
                  Explore Services
                  <svg class="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
                <div class="absolute inset-0 bg-gradient-to-r from-yellow-400 to-amber-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </NuxtLink>
              
              <NuxtLink 
                to="/contact" 
                class="group relative px-8 py-4 rounded-full border border-white/20 backdrop-blur-sm overflow-hidden"
              >
                <span class="relative z-10 flex items-center gap-2 text-white font-medium">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Watch Showreel
                </span>
                <div class="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </NuxtLink>
            </div>

            <!-- Feature Pills -->
            <div 
              :class="['flex flex-wrap gap-3 pt-2 transition-all duration-700 delay-500', isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8']"
            >
              <div 
                v-for="feature in features" 
                :key="feature.text"
                class="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10"
              >
                <svg v-if="feature.icon === 'palette'" class="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
                <svg v-else-if="feature.icon === 'clock'" class="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <svg v-else class="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <span class="text-sm text-white/70">{{ feature.text }}</span>
              </div>
            </div>
          </div>

          
        </div>
      </div>
    </div>

    <!-- Bottom Gradient Fade -->
    <div class="absolute bottom-0 left-0 right-0 h-60 bg-gradient-to-t from-[#0a0f0d] via-[#0a0f0d]/85 to-transparent pointer-events-none"></div>

    <!-- Scroll Indicator -->
    <div 
      :class="['absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-all duration-1000 delay-[800ms]', isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4']"
    >
      <span class="text-white/40 text-xs uppercase tracking-widest">Scroll</span>
      <div class="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center pt-2">
        <div class="w-1.5 h-3 rounded-full bg-amber-400 animate-bounce"></div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Animated Background Orbs */
.orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.4;
  animation: float 20s ease-in-out infinite;
}

.orb-1 {
  width: 600px;
  height: 600px;
  background: radial-gradient(circle, rgba(34, 197, 94, 0.3) 0%, transparent 70%);
  top: -200px;
  left: -200px;
  animation-delay: 0s;
}

.orb-2 {
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, rgba(212, 175, 55, 0.25) 0%, transparent 70%);
  bottom: -150px;
  right: -150px;
  animation-delay: -7s;
}

.orb-3 {
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(16, 185, 129, 0.2) 0%, transparent 70%);
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  animation-delay: -14s;
}

@keyframes float {
  0%, 100% {
    transform: translate(0, 0) scale(1);
  }
  25% {
    transform: translate(30px, -30px) scale(1.05);
  }
  50% {
    transform: translate(-20px, 20px) scale(0.95);
  }
  75% {
    transform: translate(-30px, -20px) scale(1.02);
  }
}

/* Animated Gradient Text */
@keyframes gradient-x {
  0%, 100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
}

.animate-gradient-x {
  background-size: 200% 200%;
  animation: gradient-x 4s ease infinite;
}

/* Slow Spin */
.animate-spin-slow {
  animation: spin 30s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

</style>