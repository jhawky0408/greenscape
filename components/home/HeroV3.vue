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
}))

// Scroll-based animations
const scrollY = ref(0)
const isLoaded = ref(false)
const textRevealed = ref(false)

const handleScroll = () => {
  scrollY.value = window.scrollY
}

// Marquee items
const marqueeItems = [
  'Garden Design',
  'Hardscaping',
  'Landscape Architecture',
  'Outdoor Living',
  'Sustainable Gardens',
  'Water Features',
  'Lighting Design',
  'Maintenance',
]

// Before/After slider
const sliderPosition = ref(50)
const isDragging = ref(false)
const sliderRef = ref(null)

const handleSliderMove = (e) => {
  if (!isDragging.value || !sliderRef.value) return
  const rect = sliderRef.value.getBoundingClientRect()
  const x = (e.clientX || e.touches?.[0]?.clientX) - rect.left
  const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100))
  sliderPosition.value = percentage
}

const startDrag = () => {
  isDragging.value = true
}

const stopDrag = () => {
  isDragging.value = false
}

// Typewriter effect for subtitle
const displayedSubtitle = ref('')
const subtitleIndex = ref(0)

const typeSubtitle = () => {
  const fullText = heroData.value.subtitle
  if (subtitleIndex.value < fullText.length) {
    displayedSubtitle.value += fullText[subtitleIndex.value]
    subtitleIndex.value++
    setTimeout(typeSubtitle, 30)
  }
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('mousemove', handleSliderMove)
  window.addEventListener('mouseup', stopDrag)
  window.addEventListener('touchmove', handleSliderMove)
  window.addEventListener('touchend', stopDrag)

  setTimeout(() => {
    isLoaded.value = true
  }, 100)

  setTimeout(() => {
    textRevealed.value = true
    typeSubtitle()
  }, 800)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('mousemove', handleSliderMove)
  window.removeEventListener('mouseup', stopDrag)
  window.removeEventListener('touchmove', handleSliderMove)
  window.removeEventListener('touchend', stopDrag)
})

const parallaxStyle = computed(() => ({
  transform: `translateY(${scrollY.value * 0.3}px) scale(${1 + scrollY.value * 0.0003})`
}))
</script>

<template>
  <section class="relative min-h-screen overflow-hidden bg-[#0a0f0d]">
    <!-- Background with Parallax -->
    <div class="absolute inset-0">
      <div
        class="absolute inset-[-10%] transition-transform duration-100"
        :style="parallaxStyle"
      >
        <img
          :src="heroData.image"
          :alt="heroData.title"
          class="w-full h-full object-cover"
        />
      </div>
      <div class="absolute inset-0 bg-[#0a0f0d]/70"></div>
      <div class="absolute inset-0 bg-gradient-to-b from-[#0a0f0d] via-transparent to-[#0a0f0d]"></div>
    </div>

    <!-- Animated Grid Lines -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div class="grid-lines"></div>
    </div>

    <!-- Top Marquee -->
    <div
      :class="['absolute top-0 left-0 right-0 py-4 border-b border-white/10 overflow-hidden transition-all duration-1000', isLoaded ? 'opacity-100' : 'opacity-0 -translate-y-full']"
    >
      <div class="marquee">
        <div class="marquee-content">
          <span v-for="(item, i) in [...marqueeItems, ...marqueeItems]" :key="i" class="marquee-item">
            <span class="text-white/40 text-sm tracking-widest uppercase">{{ item }}</span>
            <span class="mx-8 text-amber-400">✦</span>
          </span>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="relative z-10 min-h-screen flex flex-col justify-center">
      <div class="container mx-auto px-6 lg:px-12">
        <!-- Giant Typography -->
        <div class="max-w-6xl">
          <!-- Eyebrow -->
          <div
            :class="['flex items-center gap-4 mb-8 transition-all duration-1000', isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8']"
          >
            <div class="flex items-center gap-2">
              <div class="w-3 h-3 rounded-full bg-amber-400 animate-pulse"></div>
              <span class="text-white/60 text-sm tracking-widest uppercase">Since 2008</span>
            </div>
            <div class="h-px flex-1 max-w-32 bg-gradient-to-r from-white/20 to-transparent"></div>
          </div>

          <!-- Main Title - Oversized -->
          <div class="overflow-hidden mb-4">
            <h1
              :class="['display text-[12vw] md:text-[10vw] lg:text-[8vw] leading-[0.85] font-extralight text-white tracking-tighter transition-all duration-1000 delay-200', textRevealed ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0']"
            >
              {{ heroData.title }}
            </h1>
          </div>

          <div class="overflow-hidden mb-12">
            <h1
              :class="['display text-[12vw] md:text-[10vw] lg:text-[8vw] leading-[0.85] tracking-tighter transition-all duration-1000 delay-400', textRevealed ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0']"
            >
              <span class="italic font-light text-gradient-gold">{{ heroData.titleHighlight }}</span>
            </h1>
          </div>

          <!-- Subtitle with Typewriter -->
          <div class="grid lg:grid-cols-2 gap-12 items-end">
            <div
              :class="['transition-all duration-1000 delay-700', textRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8']"
            >
              <p class="text-xl md:text-2xl text-white/50 font-light leading-relaxed">
                {{ displayedSubtitle }}<span class="typing-cursor">|</span>
              </p>
            </div>

            <!-- CTA Area -->
            <div
              :class="['flex flex-col sm:flex-row items-start sm:items-center gap-6 transition-all duration-1000 delay-[900ms]', textRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8']"
            >
              <NuxtLink
                to="/contact"
                class="group relative"
              >
                <div class="relative px-10 py-5 bg-white text-[#0a0f0d] font-semibold text-lg rounded-full overflow-hidden transition-all duration-300 group-hover:bg-amber-400">
                  <span class="relative z-10 flex items-center gap-3">
                    Get Started
                    <svg class="w-5 h-5 transition-transform duration-300 group-hover:translate-x-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </div>
              </NuxtLink>

              <div class="flex items-center gap-4 text-white/50">
                <div class="w-px h-12 bg-white/20 hidden sm:block"></div>
                <div>
                  <div class="text-3xl font-bold text-white tabular-nums">2,847+</div>
                  <div class="text-sm uppercase tracking-wider">Projects Completed</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Before/After Slider Preview -->
      <div
        :class="['absolute bottom-24 right-6 lg:right-12 w-80 lg:w-96 transition-all duration-1000 delay-[1100ms]', textRevealed ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12']"
      >
        <div class="mb-3 flex items-center justify-between">
          <span class="text-white/40 text-xs uppercase tracking-widest">Before / After</span>
          <span class="text-amber-400 text-xs">Drag to compare</span>
        </div>
        <div
          ref="sliderRef"
          class="relative h-48 rounded-2xl overflow-hidden cursor-ew-resize select-none"
          @mousedown="startDrag"
          @touchstart="startDrag"
        >
          <!-- After Image (Full) -->
          <img
            src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&q=80"
            alt="After"
            class="absolute inset-0 w-full h-full object-cover"
          />

          <!-- Before Image (Clipped) -->
          <div
            class="absolute inset-0 overflow-hidden"
            :style="{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }"
          >
            <img
              src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80"
              alt="Before"
              class="absolute inset-0 w-full h-full object-cover grayscale"
            />
          </div>

          <!-- Slider Handle -->
          <div
            class="absolute top-0 bottom-0 w-1 bg-white shadow-lg"
            :style="{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }"
          >
            <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-xl">
              <svg class="w-5 h-5 text-[#0a0f0d]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
              </svg>
            </div>
          </div>

          <!-- Labels -->
          <div class="absolute bottom-3 left-3 px-2 py-1 bg-black/50 backdrop-blur-sm rounded text-white text-xs">Before</div>
          <div class="absolute bottom-3 right-3 px-2 py-1 bg-black/50 backdrop-blur-sm rounded text-white text-xs">After</div>
        </div>
      </div>
    </div>

    <!-- Bottom Stats Bar -->
    <div
      :class="['absolute bottom-0 left-0 right-0 border-t border-white/10 transition-all duration-1000 delay-[1200ms]', textRevealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-full']"
    >
      <div class="container mx-auto px-6 lg:px-12">
        <div class="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
          <div class="py-6 text-center">
            <div class="text-2xl md:text-3xl font-bold text-white">15+</div>
            <div class="text-white/40 text-sm">Years Experience</div>
          </div>
          <div class="py-6 text-center">
            <div class="text-2xl md:text-3xl font-bold text-white">156</div>
            <div class="text-white/40 text-sm">Design Awards</div>
          </div>
          <div class="py-6 text-center hidden md:block">
            <div class="text-2xl md:text-3xl font-bold text-white">100%</div>
            <div class="text-white/40 text-sm">Satisfaction</div>
          </div>
          <div class="py-6 text-center hidden md:block">
            <div class="text-2xl md:text-3xl font-bold text-amber-400">4.9★</div>
            <div class="text-white/40 text-sm">Client Rating</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Scroll Indicator -->
    <div
      :class="['absolute bottom-24 left-6 lg:left-12 flex items-center gap-4 transition-all duration-1000 delay-[1300ms]', textRevealed ? 'opacity-100' : 'opacity-0']"
    >
      <div class="scroll-line"></div>
      <span class="text-white/30 text-xs uppercase tracking-widest writing-vertical">Scroll to explore</span>
    </div>
  </section>
</template>

<style scoped>
/* Grid Lines Animation */
.grid-lines {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
  background-size: 100px 100px;
  animation: gridMove 20s linear infinite;
}

@keyframes gridMove {
  0% {
    transform: translate(0, 0);
  }
  100% {
    transform: translate(100px, 100px);
  }
}

/* Marquee */
.marquee {
  display: flex;
  overflow: hidden;
}

.marquee-content {
  display: flex;
  animation: scroll 30s linear infinite;
}

.marquee-item {
  display: flex;
  align-items: center;
  white-space: nowrap;
}

@keyframes scroll {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

/* Typing Cursor */
.typing-cursor {
  animation: blink 1s step-end infinite;
  color: #d4af37;
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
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
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}

/* Scroll Line */
.scroll-line {
  width: 1px;
  height: 60px;
  background: linear-gradient(to bottom, #d4af37, transparent);
  position: relative;
  overflow: hidden;
}

.scroll-line::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 20px;
  background: #d4af37;
  animation: scrollDown 2s ease-in-out infinite;
}

@keyframes scrollDown {
  0% {
    transform: translateY(-20px);
    opacity: 0;
  }
  50% {
    opacity: 1;
  }
  100% {
    transform: translateY(60px);
    opacity: 0;
  }
}

/* Vertical Text */
.writing-vertical {
  writing-mode: vertical-rl;
  text-orientation: mixed;
}
</style>
