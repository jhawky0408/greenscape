<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  content: {
    type: Object,
    default: () => ({})
  }
})

const heroData = computed(() => ({
  title: props.content?.heroTitle || 'Transform Your',
  titleHighlight: props.content?.heroTitleHighlight || 'Outdoor Paradise',
  subtitle: props.content?.heroSubtitle || 'Award-winning landscape design that brings your vision to life.',
  image: props.content?.heroImage || 'https://images.unsplash.com/photo-1558904541-efa843a96f01?w=1920&q=80',
  video: props.content?.heroVideo || null,
}))

// Mouse parallax effect
const mouseX = ref(0)
const mouseY = ref(0)
const windowWidth = ref(1)
const windowHeight = ref(1)

const handleMouseMove = (e) => {
  mouseX.value = (e.clientX / windowWidth.value - 0.5) * 2
  mouseY.value = (e.clientY / windowHeight.value - 0.5) * 2
}

const handleResize = () => {
  windowWidth.value = window.innerWidth
  windowHeight.value = window.innerHeight
}

// Staggered load animations
const isLoaded = ref(false)
const showContent = ref(false)
const showImages = ref(false)

// Floating gallery images
const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=600&q=80',
    alt: 'Garden Design',
    size: 'large'
  },
  {
    src: 'https://images.unsplash.com/photo-1598902108854-10e335adac99?w=400&q=80',
    alt: 'Hardscaping',
    size: 'medium'
  },
  {
    src: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&q=80',
    alt: 'Lawn Care',
    size: 'small'
  },
]

// Animated counter for stats
const stats = ref([
  { value: 0, target: 15, suffix: '+', label: 'Years' },
  { value: 0, target: 2847, suffix: '', label: 'Projects' },
  { value: 0, target: 100, suffix: '%', label: 'Satisfaction' },
])

const animateStats = () => {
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
    }, index * 150)
  })
}

onMounted(() => {
  handleResize()
  window.addEventListener('mousemove', handleMouseMove)
  window.addEventListener('resize', handleResize)

  // Staggered reveal
  setTimeout(() => {
    isLoaded.value = true
  }, 100)

  setTimeout(() => {
    showContent.value = true
  }, 400)

  setTimeout(() => {
    showImages.value = true
    animateStats()
  }, 800)
})

onUnmounted(() => {
  window.removeEventListener('mousemove', handleMouseMove)
  window.removeEventListener('resize', handleResize)
})

// Computed parallax transforms
const imageTransform = computed(() => ({
  transform: `translate(${mouseX.value * -15}px, ${mouseY.value * -15}px)`
}))

const floatTransform = (multiplier = 1) => computed(() => ({
  transform: `translate(${mouseX.value * 20 * multiplier}px, ${mouseY.value * 20 * multiplier}px)`
}))
</script>

<template>
  <section class="relative min-h-screen overflow-hidden bg-[#0a0f0d]">
    <!-- Animated Gradient Mesh Background -->
    <div class="absolute inset-0">
      <div class="mesh-gradient"></div>
    </div>

    <!-- Video/Image Background with Parallax -->
    <div class="absolute inset-0 overflow-hidden">
      <div
        class="absolute inset-[-50px] transition-transform duration-[1500ms] ease-out"
        :style="imageTransform"
      >
        <!-- Video Background -->
        <video
          v-if="heroData.video"
          :src="heroData.video"
          autoplay
          muted
          loop
          playsinline
          class="w-full h-full object-cover scale-110"
        />
        <!-- Fallback Image -->
        <img
          v-else
          :src="heroData.image"
          :alt="heroData.title"
          class="w-full h-full object-cover object-center scale-110"
        />
      </div>

      <!-- Cinematic Overlays -->
      <div class="absolute inset-0 bg-[#0a0f0d]/60"></div>
      <div class="absolute inset-0 bg-gradient-to-r from-[#0a0f0d] via-transparent to-[#0a0f0d]/80"></div>
      <div class="absolute inset-0 bg-gradient-to-t from-[#0a0f0d] via-transparent to-[#0a0f0d]/40"></div>

      <!-- Film Grain -->
      <div class="film-grain"></div>

      <!-- Scan Lines -->
      <div class="scan-lines"></div>
    </div>

    <!-- Floating Organic Shapes -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div
        class="absolute top-20 left-10 w-[500px] h-[500px] opacity-30"
        :style="floatTransform(0.5).value"
      >
        <svg viewBox="0 0 200 200" class="w-full h-full morph-shape">
          <defs>
            <linearGradient id="shapeGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style="stop-color:#d4af37;stop-opacity:0.4" />
              <stop offset="100%" style="stop-color:#22c55e;stop-opacity:0.1" />
            </linearGradient>
          </defs>
          <path fill="url(#shapeGrad1)" d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,79.6,-45.8C87.4,-32.5,90,-16.3,88.5,-0.9C87,14.6,81.4,29.2,73.1,42.1C64.8,55,53.8,66.2,40.6,74.5C27.4,82.8,12,88.2,-3.4,88.8C-18.8,89.4,-37.6,85.2,-51.2,76.8C-64.8,68.4,-73.2,55.8,-79.2,42.1C-85.2,28.4,-88.8,13.7,-87.9,-0.5C-87,-14.7,-81.6,-29.5,-73.4,-42.1C-65.2,-54.7,-54.2,-65.2,-41.4,-73.3C-28.6,-81.4,-14.3,-87.1,0.6,-88.1C15.5,-89.1,30.6,-85.4,44.7,-76.4Z" transform="translate(100 100)" />
        </svg>
      </div>

      <div
        class="absolute bottom-10 right-10 w-[400px] h-[400px] opacity-20"
        :style="floatTransform(-0.3).value"
      >
        <svg viewBox="0 0 200 200" class="w-full h-full morph-shape-reverse">
          <defs>
            <linearGradient id="shapeGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style="stop-color:#10b981;stop-opacity:0.3" />
              <stop offset="100%" style="stop-color:#d4af37;stop-opacity:0.1" />
            </linearGradient>
          </defs>
          <path fill="url(#shapeGrad2)" d="M39.5,-67.5C52.9,-60.5,66.9,-53.5,75.2,-42.1C83.5,-30.7,86.1,-15.3,85.1,-0.6C84.1,14.2,79.5,28.3,71.5,40.5C63.5,52.7,52.1,62.9,39.1,70.3C26.1,77.7,11.5,82.3,-2.8,81.7C-17.1,81.1,-34.3,75.3,-48.5,66C-62.7,56.7,-74,43.9,-80.3,28.9C-86.6,13.9,-87.9,-3.3,-83.9,-19.2C-79.9,-35.1,-70.6,-49.7,-58,-60.1C-45.4,-70.5,-29.5,-76.7,-14.1,-78.2C1.3,-79.7,26.1,-76.5,39.5,-67.5Z" transform="translate(100 100)" />
        </svg>
      </div>
    </div>

    <!-- Main Content -->
    <div class="relative z-10 min-h-screen">
      <div class="container mx-auto px-6 lg:px-12 min-h-screen flex items-center">
        <div class="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full py-24">

          <!-- Left Content -->
          <div class="lg:col-span-6 xl:col-span-5 space-y-8">
            <!-- Eyebrow with animated line -->
            <div
              :class="['flex items-center gap-4 transition-all duration-1000', isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8']"
            >
              <div :class="['h-px bg-gradient-to-r from-amber-400 to-transparent transition-all duration-1000 delay-300', isLoaded ? 'w-16' : 'w-0']"></div>
              <span class="text-amber-400 text-sm font-medium tracking-[0.3em] uppercase">Est. 2008</span>
            </div>

            <!-- Main Headline with Character Animation -->
            <div class="space-y-2 overflow-hidden">
              <h1 class="display">
                <span
                  :class="['block text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extralight text-white tracking-tight transition-all duration-1000 delay-200', showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-full']"
                >
                  {{ heroData.title }}
                </span>
                <span
                  :class="['block text-5xl md:text-6xl lg:text-7xl xl:text-8xl transition-all duration-1000 delay-400', showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-full']"
                >
                  <span class="display italic text-gradient-gold font-light">{{ heroData.titleHighlight }}</span>
                </span>
              </h1>
            </div>

            <!-- Animated Divider -->
            <div
              :class="['flex items-center gap-4 transition-all duration-1000 delay-500', showContent ? 'opacity-100' : 'opacity-0']"
            >
              <div class="flex gap-1">
                <span class="w-3 h-3 rounded-full bg-amber-400"></span>
                <span class="w-3 h-3 rounded-full bg-emerald-400"></span>
                <span class="w-3 h-3 rounded-full bg-white/30"></span>
              </div>
              <div class="flex-1 h-px bg-gradient-to-r from-white/20 to-transparent"></div>
            </div>

            <!-- Subtitle -->
            <p
              :class="['text-xl md:text-2xl text-white/50 font-light leading-relaxed max-w-lg transition-all duration-1000 delay-600', showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8']"
            >
              {{ heroData.subtitle }}
            </p>

            <!-- CTA Buttons -->
            <div
              :class="['flex flex-wrap items-center gap-6 pt-4 transition-all duration-1000 delay-700', showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8']"
            >
              <NuxtLink
                to="/contact"
                class="group relative"
              >
                <div class="absolute inset-0 bg-gradient-to-r from-amber-500 to-yellow-500 rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
                <div class="relative px-10 py-5 bg-gradient-to-r from-amber-500 to-yellow-500 rounded-full overflow-hidden">
                  <span class="relative z-10 flex items-center gap-3 text-[#0a0f0d] font-semibold text-lg">
                    Start Your Project
                    <svg class="w-5 h-5 transition-transform duration-300 group-hover:translate-x-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </div>
              </NuxtLink>

              <NuxtLink
                to="/projects"
                class="group flex items-center gap-3 text-white/70 hover:text-white transition-colors"
              >
                <div class="w-14 h-14 rounded-full border-2 border-white/20 flex items-center justify-center group-hover:border-amber-400/50 group-hover:bg-amber-400/10 transition-all">
                  <svg class="w-5 h-5 ml-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                </div>
                <span class="font-medium">View Our Work</span>
              </NuxtLink>
            </div>

            <!-- Stats Row -->
            <div
              :class="['grid grid-cols-3 gap-8 pt-8 border-t border-white/10 transition-all duration-1000 delay-[900ms]', showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8']"
            >
              <div v-for="stat in stats" :key="stat.label" class="text-center lg:text-left">
                <div class="text-3xl lg:text-4xl font-bold text-white tabular-nums">
                  {{ stat.value }}{{ stat.suffix }}
                </div>
                <div class="text-white/40 text-sm uppercase tracking-wider mt-1">{{ stat.label }}</div>
              </div>
            </div>
          </div>

          <!-- Right Side - Floating Image Gallery -->
          <div class="lg:col-span-6 xl:col-span-7 relative hidden lg:block">
            <div class="relative h-[600px]">
              <!-- Main Large Image -->
              <div
                :class="['absolute top-0 right-0 w-[380px] h-[480px] rounded-3xl overflow-hidden shadow-2xl shadow-black/50 transition-all duration-1000', showImages ? 'opacity-100 translate-x-0 translate-y-0' : 'opacity-0 translate-x-12 translate-y-12']"
                :style="floatTransform(0.3).value"
              >
                <img
                  :src="galleryImages[0].src"
                  :alt="galleryImages[0].alt"
                  class="w-full h-full object-cover"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-[#0a0f0d]/60 via-transparent to-transparent"></div>
                <div class="absolute bottom-6 left-6 right-6">
                  <span class="text-amber-400 text-sm font-medium tracking-wider uppercase">Featured</span>
                  <h3 class="text-white text-xl font-semibold mt-1">{{ galleryImages[0].alt }}</h3>
                </div>
              </div>

              <!-- Medium Image -->
              <div
                :class="['absolute top-32 left-0 w-[260px] h-[320px] rounded-2xl overflow-hidden shadow-xl shadow-black/40 transition-all duration-1000 delay-200', showImages ? 'opacity-100 translate-x-0 translate-y-0' : 'opacity-0 -translate-x-12 translate-y-12']"
                :style="floatTransform(-0.4).value"
              >
                <img
                  :src="galleryImages[1].src"
                  :alt="galleryImages[1].alt"
                  class="w-full h-full object-cover"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-[#0a0f0d]/50 to-transparent"></div>
              </div>

              <!-- Small Image -->
              <div
                :class="['absolute bottom-0 right-24 w-[200px] h-[240px] rounded-2xl overflow-hidden shadow-xl shadow-black/40 transition-all duration-1000 delay-400', showImages ? 'opacity-100 translate-x-0 translate-y-0' : 'opacity-0 translate-x-8 -translate-y-8']"
                :style="floatTransform(0.5).value"
              >
                <img
                  :src="galleryImages[2].src"
                  :alt="galleryImages[2].alt"
                  class="w-full h-full object-cover"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-[#0a0f0d]/50 to-transparent"></div>
              </div>

              <!-- Decorative Elements -->
              <div
                :class="['absolute top-10 left-32 w-20 h-20 border-2 border-amber-400/30 rounded-full transition-all duration-1000 delay-600', showImages ? 'opacity-100 scale-100' : 'opacity-0 scale-0']"
                :style="floatTransform(-0.6).value"
              ></div>

              <div
                :class="['absolute bottom-24 left-48 transition-all duration-1000 delay-700', showImages ? 'opacity-100' : 'opacity-0']"
                :style="floatTransform(0.4).value"
              >
                <div class="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/10">
                  <div class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                  <span class="text-white/70 text-sm">Available Now</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom Gradient -->
    <div class="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#0a0f0d] to-transparent pointer-events-none"></div>

    <!-- Scroll Indicator -->
    <div
      :class="['absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 transition-all duration-1000 delay-[1200ms]', showImages ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4']"
    >
      <div class="scroll-indicator">
        <div class="scroll-dot"></div>
      </div>
      <span class="text-white/30 text-xs uppercase tracking-[0.2em]">Discover</span>
    </div>
  </section>
</template>

<style scoped>
/* Mesh Gradient Background */
.mesh-gradient {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(at 40% 20%, rgba(212, 175, 55, 0.15) 0px, transparent 50%),
    radial-gradient(at 80% 0%, rgba(16, 185, 129, 0.1) 0px, transparent 50%),
    radial-gradient(at 0% 50%, rgba(34, 197, 94, 0.1) 0px, transparent 50%),
    radial-gradient(at 80% 50%, rgba(212, 175, 55, 0.08) 0px, transparent 50%),
    radial-gradient(at 0% 100%, rgba(16, 185, 129, 0.12) 0px, transparent 50%);
  animation: meshMove 20s ease-in-out infinite;
}

@keyframes meshMove {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.8;
  }
}

/* Film Grain Effect */
.film-grain {
  position: absolute;
  inset: 0;
  opacity: 0.04;
  pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
}

/* Scan Lines */
.scan-lines {
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 2px,
    rgba(0, 0, 0, 0.03) 2px,
    rgba(0, 0, 0, 0.03) 4px
  );
  pointer-events: none;
}

/* Morphing Shape Animation */
.morph-shape {
  animation: morph 15s ease-in-out infinite;
}

.morph-shape-reverse {
  animation: morph 15s ease-in-out infinite reverse;
}

@keyframes morph {
  0%, 100% {
    transform: rotate(0deg) scale(1);
  }
  25% {
    transform: rotate(5deg) scale(1.05);
  }
  50% {
    transform: rotate(-3deg) scale(0.95);
  }
  75% {
    transform: rotate(3deg) scale(1.02);
  }
}

/* Scroll Indicator */
.scroll-indicator {
  width: 24px;
  height: 40px;
  border: 2px solid rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  position: relative;
  overflow: hidden;
}

.scroll-dot {
  width: 4px;
  height: 8px;
  background: linear-gradient(to bottom, #d4af37, #22c55e);
  border-radius: 2px;
  position: absolute;
  left: 50%;
  top: 6px;
  transform: translateX(-50%);
  animation: scrollBounce 2s ease-in-out infinite;
}

@keyframes scrollBounce {
  0%, 100% {
    top: 6px;
    opacity: 1;
  }
  50% {
    top: 22px;
    opacity: 0.5;
  }
}

/* Gold Gradient Text */
.text-gradient-gold {
  background: linear-gradient(135deg, #d4af37 0%, #f5d76e 50%, #d4af37 100%);
  background-size: 200% 200%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: shimmer 3s ease-in-out infinite;
}

@keyframes shimmer {
  0%, 100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
}
</style>
