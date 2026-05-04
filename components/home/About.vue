<script setup>
import { computed } from 'vue'

const props = defineProps({
  content: {
    type: Object,
    default: () => ({})
  }
})

const aboutData = computed(() => ({
  eyebrow: props.content?.aboutEyebrow || 'Why Choose Us',
  title: props.content?.aboutTitle || "Crafting Living",
  titleHighlight: props.content?.aboutTitleHighlight || "Masterpieces",
  description: props.content?.aboutDescription || 'For over 15 years, we\'ve transformed ordinary spaces into extraordinary outdoor sanctuaries. Our approach combines horticultural expertise with artistic vision, creating landscapes that evolve beautifully through every season.',
  secondaryText: props.content?.aboutSecondaryText || 'Every project begins with understanding your lifestyle, preferences, and the unique characteristics of your property. We don\'t just plant gardens—we design living ecosystems that thrive.',
  image: props.content?.aboutImage || 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
  secondaryImage: props.content?.aboutSecondaryImage || 'https://images.unsplash.com/photo-1558904541-efa843a96f01?w=600&q=80',
}))

const features = [
  { 
    icon: 'certified',
    title: 'Certified Experts',
    description: 'Licensed horticulturists & landscape architects'
  },
  { 
    icon: 'eco',
    title: 'Eco-Conscious',
    description: 'Sustainable practices & native plantings'
  },
  { 
    icon: 'warranty',
    title: '5-Year Warranty',
    description: 'Complete coverage on all installations'
  },
]

const milestones = [
  { year: '2008', label: 'Founded' },
  { year: '2847', label: 'Projects' },
  { year: '100%', label: 'Satisfaction' },
]

</script>

<template>
  <section class="relative py-24 lg:py-32 bg-[#0a0f0d] overflow-hidden">
    <!-- Background Elements -->
    <div class="absolute inset-0">
      <!-- Decorative gradient orbs -->
      <div class="absolute top-1/4 -left-32 w-64 h-64 bg-emerald-500/10 rounded-full blur-[100px]"></div>
      <div class="absolute bottom-1/4 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-[120px]"></div>
    </div>

    <div class="relative container mx-auto px-6 lg:px-12">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        
        <!-- Image Column - Creative Layout -->
        <div
          data-aos="fade-right"
          data-aos-duration="1000"
          class="lg:col-span-6 relative"
        >
          <div class="relative">
            <!-- Main Image -->
            <div class="relative rounded-3xl overflow-hidden shadow-2xl shadow-black/50">
              <img
                :src="aboutData.image"
                :alt="aboutData.title"
                class="w-full aspect-[4/5] object-cover"
              />
              <!-- Gradient overlay -->
              <div class="absolute inset-0 bg-gradient-to-t from-[#0a0f0d]/60 via-transparent to-transparent"></div>
            </div>

            <!-- Secondary floating image -->
            <div class="absolute -bottom-8 -right-8 lg:-right-16 w-48 lg:w-64 rounded-2xl overflow-hidden border-4 border-[#0a0f0d] shadow-xl">
              <img
                :src="aboutData.secondaryImage"
                alt="Garden detail"
                class="w-full aspect-square object-cover"
              />
            </div>

            <!-- Experience badge -->
            <div class="absolute -top-6 -left-6 lg:-left-8">
              <div class="relative">
                <!-- Glow effect -->
                <div class="absolute inset-0 bg-amber-500/30 rounded-2xl blur-xl"></div>
                <!-- Badge content -->
                <div class="relative px-6 py-4 bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl">
                  <div class="text-4xl font-bold text-[#0a0f0d]">15+</div>
                  <div class="text-sm font-medium text-[#0a0f0d]/70">Years of Excellence</div>
                </div>
              </div>
            </div>

            <!-- Decorative frame element -->
            <div class="absolute top-12 left-12 w-full h-full border-2 border-white/10 rounded-3xl -z-10"></div>
          </div>
        </div>

        <!-- Content Column -->
        <div class="lg:col-span-6 space-y-8">
          <!-- Eyebrow -->
          <div
            data-aos="fade-up"
            class="flex items-center gap-3"
          >
            <div class="flex items-center gap-1">
              <span class="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span class="w-2 h-2 rounded-full bg-emerald-400/60"></span>
              <span class="w-2 h-2 rounded-full bg-emerald-400/30"></span>
            </div>
            <span class="text-emerald-400 text-sm font-medium tracking-widest uppercase">{{ aboutData.eyebrow }}</span>
          </div>

          <!-- Title -->
          <h2
            data-aos="fade-up"
            data-aos-delay="100"
            class="display text-4xl md:text-5xl lg:text-6xl tracking-tight"
          >
            <span class="font-light text-white">{{ aboutData.title }}&nbsp;</span>
            <span class="italic text-gradient-primary pr-1">
              {{ aboutData.titleHighlight }}
            </span>
          </h2>

          <!-- Description -->
          <div
            data-aos="fade-up"
            data-aos-delay="200"
            class="space-y-4"
          >
            <p class="text-lg text-white/70 leading-relaxed">
              {{ aboutData.description }}
            </p>
            <p class="text-white/50 leading-relaxed">
              {{ aboutData.secondaryText }}
            </p>
          </div>

          <!-- Features Grid -->
          <div
            data-aos="fade-up"
            data-aos-delay="300"
            class="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4"
          >
            <div 
              v-for="feature in features" 
              :key="feature.title"
              class="group p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] hover:border-white/10 transition-all duration-300"
            >
              <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 border border-emerald-500/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                <svg v-if="feature.icon === 'certified'" class="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
                <svg v-else-if="feature.icon === 'eco'" class="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <svg v-else class="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h4 class="text-white font-semibold text-sm mb-1">{{ feature.title }}</h4>
              <p class="text-white/40 text-xs leading-relaxed">{{ feature.description }}</p>
            </div>
          </div>

          <!-- CTA Row -->
          <div
            data-aos="fade-up"
            data-aos-delay="400"
            class="flex flex-wrap items-center gap-6 pt-4"
          >
            <NuxtLink 
              to="/about" 
              class="group relative px-8 py-4 bg-gradient-to-r from-amber-500 to-yellow-500 rounded-full overflow-hidden"
            >
              <span class="relative z-10 flex items-center gap-2 text-[#0a0f0d] font-semibold">
                Discover Our Story
                <svg class="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
              <div class="absolute inset-0 bg-gradient-to-r from-yellow-400 to-amber-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </NuxtLink>

            <!-- Milestone stats inline -->
            <div class="flex items-center gap-6">
              <div v-for="(milestone, index) in milestones" :key="milestone.label" class="flex items-center gap-2">
                <span class="text-2xl font-bold text-white">{{ milestone.year }}</span>
                <span class="text-white/40 text-xs uppercase tracking-wider">{{ milestone.label }}</span>
                <span v-if="index < milestones.length - 1" class="w-px h-8 bg-white/10 ml-4"></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Decorative bottom border -->
    <div class="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
  </section>
</template>

