<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  content: {
    type: Object,
    default: () => ({})
  }
})

const parallaxOffset = ref(0)
const sectionRef = ref(null)

const handleScroll = () => {
  if (sectionRef.value) {
    const rect = sectionRef.value.getBoundingClientRect()
    const scrollProgress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height)
    parallaxOffset.value = scrollProgress * 80
  }
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <section
    ref="sectionRef"
    class="relative py-24 lg:py-32 overflow-hidden"
  >
    <!-- Parallax Background Image -->
    <div
      class="absolute inset-0 w-full h-[120%] -top-[10%]"
      :style="{ transform: `translateY(${parallaxOffset}px)` }"
    >
      <img
        src="https://images.unsplash.com/photo-1558904541-efa843a96f01?w=1920&q=80"
        alt="Beautiful garden landscape"
        class="w-full h-full object-cover"
      />
    </div>

    <!-- Dark Overlay -->
    <div class="absolute inset-0 bg-gradient-to-b from-[#0a0f0d]/80 via-[#0a0f0d]/70 to-[#0a0f0d]/90"></div>

    <!-- Decorative Elements -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[150px]"></div>
    </div>

    <!-- Content -->
    <div class="relative container mx-auto px-6 lg:px-12">
      <div class="max-w-3xl mx-auto text-center">
        <!-- Eyebrow -->
        <div
          class="flex items-center justify-center gap-3 mb-6"
          data-aos="fade-up"
        >
          <div class="w-8 h-px bg-gradient-to-r from-transparent to-amber-500"></div>
          <span class="text-amber-400 text-sm font-medium tracking-widest uppercase">Get Started</span>
          <div class="w-8 h-px bg-gradient-to-l from-transparent to-amber-500"></div>
        </div>

        <!-- Heading -->
        <h2
          class="display text-3xl md:text-4xl lg:text-5xl text-white mb-6 leading-tight"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          Ready to Transform Your<br>
          <span class="italic text-gradient-primary pr-2">
            Outdoor Space?
          </span>
        </h2>

        <!-- Description -->
        <p
          class="text-white/60 text-lg mb-10 max-w-2xl mx-auto leading-relaxed"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          Let our expert team bring your landscaping vision to life. Schedule a free consultation today and discover the possibilities for your property.
        </p>

        <!-- CTA Buttons -->
        <div
          class="flex flex-col sm:flex-row items-center justify-center gap-4"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          <NuxtLink
            to="/contact"
            class="group flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 transition-all duration-300 shadow-lg shadow-amber-500/25"
          >
            <span class="text-[#0a0f0d] font-semibold">Get Free Quote</span>
            <svg class="w-5 h-5 text-[#0a0f0d] transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </NuxtLink>

          <a
            href="tel:5551234567"
            class="group flex items-center gap-3 px-8 py-4 rounded-full border border-white/20 hover:border-white/40 hover:bg-white/5 transition-all duration-300"
          >
            <svg class="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <span class="text-white font-medium">Call Us Now</span>
          </a>
        </div>

        <!-- Trust Indicators -->
        <div
          class="flex flex-wrap items-center justify-center gap-8 mt-12 pt-8 border-t border-white/10"
          data-aos="fade-up"
          data-aos-delay="400"
        >
          <div class="flex items-center gap-2">
            <svg class="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
            </svg>
            <span class="text-white/60 text-sm">Free Consultation</span>
          </div>
          <div class="flex items-center gap-2">
            <svg class="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
            </svg>
            <span class="text-white/60 text-sm">Licensed & Insured</span>
          </div>
          <div class="flex items-center gap-2">
            <svg class="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
            </svg>
            <span class="text-white/60 text-sm">Satisfaction Guaranteed</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

