<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  content: {
    type: Object,
    default: () => ({})
  }
})

const defaultProjects = [
  {
    title: 'Sunlit Garden Sanctuary',
    category: 'Landscape Design',
    image: 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?w=800&q=80',
    location: 'Malibu, CA'
  },
  {
    title: 'Modern Estate Grounds',
    category: 'Full Property',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
    location: 'Beverly Hills, CA'
  },
  {
    title: 'Wildflower Meadow',
    category: 'Native Planting',
    image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800&q=80',
    location: 'Santa Barbara, CA'
  },
  {
    title: 'Zen Water Garden',
    category: 'Water Features',
    image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&q=80',
    location: 'Pasadena, CA'
  },
  {
    title: 'Coastal Retreat',
    category: 'Hardscaping',
    image: 'https://images.unsplash.com/photo-1598902108854-10e335adac99?w=800&q=80',
    location: 'La Jolla, CA'
  },
  {
    title: 'English Rose Garden',
    category: 'Garden Design',
    image: 'https://images.unsplash.com/photo-1558904541-efa843a96f01?w=800&q=80',
    location: 'Carmel, CA'
  }
]

const projects = computed(() => props.content?.projects || defaultProjects)

const sectionData = computed(() => ({
  eyebrow: props.content?.galleryEyebrow || 'Our Portfolio',
  title: props.content?.galleryTitle || 'Featured',
  titleHighlight: props.content?.galleryTitleHighlight || 'Transformations',
  description: props.content?.galleryDescription || 'Each project tells a story of collaboration, creativity, and craftsmanship.'
}))

const categories = ['All', 'Landscape Design', 'Hardscaping', 'Water Features', 'Native Planting']
const activeCategory = ref('All')

const filteredProjects = computed(() => {
  if (activeCategory.value === 'All') return projects.value
  return projects.value.filter(p => p.category === activeCategory.value)
})
</script>

<template>
  <section class="relative py-24 lg:py-32 bg-[#0a0f0d] overflow-hidden">
    <!-- Background Elements -->
    <div class="absolute inset-0">
      <div class="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-to-b from-amber-500/5 to-transparent rounded-full blur-[120px]"></div>
    </div>

    <div class="relative container mx-auto px-6 lg:px-12">
      <!-- Section Header -->
      <div class="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
        <div class="max-w-2xl">
          <!-- Eyebrow -->
          <div
            class="flex items-center gap-3 mb-6"
            data-aos="fade-up"
          >
            <svg class="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span class="text-amber-400 text-sm font-medium tracking-widest uppercase">{{ sectionData.eyebrow }}</span>
          </div>

          <!-- Title -->
          <h2
            class="display text-4xl md:text-5xl lg:text-6xl tracking-tight"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            <span class="font-light text-white">{{ sectionData.title }}&nbsp;</span>
            <span class="italic text-gradient-primary pr-1">
              {{ sectionData.titleHighlight }}
            </span>
          </h2>
        </div>

        <!-- Category Filter -->
        <div
          class="flex flex-wrap gap-2"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          <button
            v-for="category in categories"
            :key="category"
            @click="activeCategory = category"
            :class="[
              'px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300',
              activeCategory === category 
                ? 'bg-amber-500 text-[#0a0f0d]' 
                : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white border border-white/10'
            ]"
          >
            {{ category }}
          </button>
        </div>
      </div>

      <!-- Gallery Grid - Clean 3 Column -->
      <div
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        data-aos="fade-up"
        data-aos-delay="300"
      >
        <div
          v-for="(project, index) in filteredProjects"
          :key="project.title"
          class="group relative rounded-3xl overflow-hidden cursor-pointer aspect-[4/5]"
        >
          <!-- Image -->
          <img
            :src="project.image"
            :alt="project.title"
            class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          
          <!-- Overlay Gradient - Always visible base, stronger on hover -->
          <div class="absolute inset-0 bg-gradient-to-t from-[#0a0f0d] via-[#0a0f0d]/30 to-transparent"></div>
          <div class="absolute inset-0 bg-[#0a0f0d]/0 group-hover:bg-[#0a0f0d]/40 transition-all duration-500"></div>
          
          <!-- Category Badge - Top Right -->
          <div class="absolute top-5 right-5 z-10">
            <span class="px-3 py-1.5 rounded-full bg-black/30 backdrop-blur-md border border-white/10 text-white/90 text-xs font-medium uppercase tracking-wider">
              {{ project.category }}
            </span>
          </div>

          <!-- Content - Bottom -->
          <div class="absolute inset-x-0 bottom-0 p-6 z-10">
            <!-- Location - Hidden by default, shows on hover -->
            <div class="flex items-center gap-2 mb-2 opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
              <svg class="w-3.5 h-3.5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span class="text-white/70 text-sm">{{ project.location }}</span>
            </div>

            <!-- Title - Always visible -->
            <h3
              class="text-xl lg:text-2xl font-bold text-white mb-4"
            >
              {{ project.title }}
            </h3>

            <!-- CTA - Hidden by default, shows on hover -->
            <div class="flex items-center justify-between opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 delay-75">
              <NuxtLink 
                :to="`/portfolio/${project.title.toLowerCase().replace(/ /g, '-')}`"
                class="flex items-center gap-2 text-amber-400 font-medium text-sm hover:text-amber-300 transition-colors"
              >
                <span>View Project</span>
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </NuxtLink>

              <button class="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-amber-500 hover:border-amber-500 transition-all duration-300">
                <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                </svg>
              </button>
            </div>
          </div>

          <!-- Decorative corner accent -->
          <div class="absolute top-5 left-5 w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <svg class="w-full h-full text-amber-400/60" viewBox="0 0 24 24" fill="none">
              <path d="M0 0V24H2V2H24V0H0Z" fill="currentColor"/>
            </svg>
          </div>
        </div>
      </div>

      <!-- Bottom CTA -->
      <div
        class="flex flex-col sm:flex-row items-center justify-center gap-6 mt-16"
        data-aos="fade-up"
        data-aos-delay="400"
      >
        <p class="text-white/50 text-center">
          Ready to see more of our work?
        </p>
        <NuxtLink 
          to="/portfolio" 
          class="group flex items-center gap-3 px-6 py-3 rounded-full border border-white/20 hover:border-amber-500/50 hover:bg-amber-500/10 transition-all duration-300"
        >
          <span class="text-white font-medium">View Full Portfolio</span>
          <div class="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center group-hover:bg-amber-400 transition-colors">
            <svg class="w-4 h-4 text-[#0a0f0d]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </div>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

