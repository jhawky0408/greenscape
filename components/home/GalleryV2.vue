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
    id: 1,
    title: 'Sunlit Garden Sanctuary',
    category: 'Landscape Design',
    image: 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?w=1200&q=80',
    location: 'Malibu, CA',
    year: '2024',
    size: 'featured'
  },
  {
    id: 2,
    title: 'Modern Estate Grounds',
    category: 'Full Property',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
    location: 'Beverly Hills, CA',
    year: '2024',
    size: 'tall'
  },
  {
    id: 3,
    title: 'Wildflower Meadow',
    category: 'Native Planting',
    image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800&q=80',
    location: 'Santa Barbara, CA',
    year: '2023',
    size: 'normal'
  },
  {
    id: 4,
    title: 'Zen Water Garden',
    category: 'Water Features',
    image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&q=80',
    location: 'Pasadena, CA',
    year: '2023',
    size: 'normal'
  },
  {
    id: 5,
    title: 'Coastal Retreat',
    category: 'Hardscaping',
    image: 'https://images.unsplash.com/photo-1598902108854-10e335adac99?w=800&q=80',
    location: 'La Jolla, CA',
    year: '2023',
    size: 'wide'
  },
  {
    id: 6,
    title: 'English Rose Garden',
    category: 'Garden Design',
    image: 'https://images.unsplash.com/photo-1558904541-efa843a96f01?w=800&q=80',
    location: 'Carmel, CA',
    year: '2022',
    size: 'normal'
  }
]

const projects = computed(() => props.content?.projects || defaultProjects)

const sectionData = computed(() => ({
  eyebrow: props.content?.galleryEyebrow || 'Our Portfolio',
  title: props.content?.galleryTitle || 'Recent',
  titleHighlight: props.content?.galleryTitleHighlight || 'Projects',
  description: props.content?.galleryDescription || 'A curated selection of our finest landscape transformations.'
}))

// Featured project (first one with featured size, or first project)
const featuredProject = computed(() => projects.value.find(p => p.size === 'featured') || projects.value[0])

// Rest of projects
const gridProjects = computed(() => projects.value.filter(p => p.id !== featuredProject.value.id))

// Lightbox
const lightboxOpen = ref(false)
const lightboxProject = ref(null)

const openLightbox = (project) => {
  lightboxProject.value = project
  lightboxOpen.value = true
  document.body.style.overflow = 'hidden'
}

const closeLightbox = () => {
  lightboxOpen.value = false
  lightboxProject.value = null
  document.body.style.overflow = ''
}

const nextProject = () => {
  const currentIndex = projects.value.findIndex(p => p.id === lightboxProject.value.id)
  const nextIndex = (currentIndex + 1) % projects.value.length
  lightboxProject.value = projects.value[nextIndex]
}

const prevProject = () => {
  const currentIndex = projects.value.findIndex(p => p.id === lightboxProject.value.id)
  const prevIndex = (currentIndex - 1 + projects.value.length) % projects.value.length
  lightboxProject.value = projects.value[prevIndex]
}

// Stats
const stats = [
  { value: '2,847', label: 'Projects' },
  { value: '15+', label: 'Years' },
  { value: '100%', label: 'Satisfaction' },
]
</script>

<template>
  <section class="relative py-24 lg:py-32 bg-[#0a0f0d] overflow-hidden">
    <!-- Background -->
    <div class="absolute inset-0">
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-gradient-radial from-emerald-950/30 to-transparent rounded-full"></div>
    </div>

    <div class="relative container mx-auto px-6 lg:px-12">
      <!-- Header -->
      <div class="grid lg:grid-cols-2 gap-12 items-end mb-16">
        <div>
          <div data-aos="fade-up" class="flex items-center gap-3 mb-6">
            <div class="w-12 h-px bg-gradient-to-r from-amber-500 to-transparent"></div>
            <span class="text-amber-400 text-sm font-medium tracking-widest uppercase">{{ sectionData.eyebrow }}</span>
          </div>

          <h2 data-aos="fade-up" data-aos-delay="100" class="display text-4xl md:text-5xl lg:text-6xl xl:text-7xl tracking-tight mb-6">
            <span class="font-extralight text-white">{{ sectionData.title }}</span>
            <br />
            <span class="italic font-light text-gradient-gold">{{ sectionData.titleHighlight }}</span>
          </h2>

          <p data-aos="fade-up" data-aos-delay="200" class="text-white/50 text-lg max-w-md">
            {{ sectionData.description }}
          </p>
        </div>

        <!-- Stats -->
        <div data-aos="fade-up" data-aos-delay="300" class="flex items-center gap-8 lg:justify-end">
          <div v-for="(stat, index) in stats" :key="stat.label" class="text-center">
            <div class="text-3xl lg:text-4xl font-bold text-white">{{ stat.value }}</div>
            <div class="text-white/40 text-sm uppercase tracking-wider">{{ stat.label }}</div>
          </div>
        </div>
      </div>

      <!-- Bento Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
        <!-- Featured Project - Large -->
        <div
          data-aos="fade-up"
          data-aos-delay="100"
          class="lg:col-span-7 lg:row-span-2"
        >
          <div
            @click="openLightbox(featuredProject)"
            class="group relative h-[400px] lg:h-full min-h-[500px] rounded-3xl overflow-hidden cursor-pointer"
          >
            <img
              :src="featuredProject.image"
              :alt="featuredProject.title"
              class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-[#0a0f0d] via-[#0a0f0d]/20 to-transparent"></div>
            <div class="absolute inset-0 bg-[#0a0f0d]/0 group-hover:bg-[#0a0f0d]/30 transition-all duration-500"></div>

            <!-- Featured Badge -->
            <div class="absolute top-6 left-6">
              <span class="px-4 py-2 rounded-full bg-amber-500 text-[#0a0f0d] text-xs font-bold uppercase tracking-wider">
                Featured
              </span>
            </div>

            <!-- Expand Icon -->
            <div class="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
              <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
              </svg>
            </div>

            <!-- Content -->
            <div class="absolute inset-x-0 bottom-0 p-8">
              <div class="flex items-center gap-3 mb-3">
                <span class="px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm text-white/80 text-xs font-medium">
                  {{ featuredProject.category }}
                </span>
                <span class="text-white/50 text-sm">{{ featuredProject.year }}</span>
              </div>
              <h3 class="text-3xl lg:text-4xl font-light text-white mb-2">
                {{ featuredProject.title }}
              </h3>
              <div class="flex items-center gap-2 text-white/60">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                </svg>
                <span>{{ featuredProject.location }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Grid Projects -->
        <div
          v-for="(project, index) in gridProjects.slice(0, 4)"
          :key="project.id"
          data-aos="fade-up"
          :data-aos-delay="200 + index * 100"
          :class="[
            'lg:col-span-5',
            project.size === 'tall' ? 'lg:row-span-2' : '',
            project.size === 'wide' ? 'lg:col-span-5' : ''
          ]"
        >
          <div
            @click="openLightbox(project)"
            :class="[
              'group relative rounded-2xl overflow-hidden cursor-pointer',
              project.size === 'tall' ? 'h-full min-h-[400px]' : 'h-[240px] lg:h-[280px]'
            ]"
          >
            <img
              :src="project.image"
              :alt="project.title"
              class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-[#0a0f0d] via-[#0a0f0d]/30 to-transparent"></div>
            <div class="absolute inset-0 bg-[#0a0f0d]/0 group-hover:bg-[#0a0f0d]/40 transition-all duration-500"></div>

            <!-- Expand Icon -->
            <div class="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-300">
              <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
              </svg>
            </div>

            <!-- Content -->
            <div class="absolute inset-x-0 bottom-0 p-5">
              <span class="text-amber-400 text-xs font-medium uppercase tracking-wider">{{ project.category }}</span>
              <h3 class="text-lg font-semibold text-white mt-1">{{ project.title }}</h3>
            </div>
          </div>
        </div>
      </div>

      <!-- View All -->
      <div data-aos="fade-up" class="flex justify-center mt-12">
        <NuxtLink
          to="/portfolio"
          class="group flex items-center gap-4 px-8 py-4 rounded-full border border-white/20 hover:border-amber-500/50 hover:bg-amber-500/10 transition-all duration-300"
        >
          <span class="text-white font-medium">Explore All Projects</span>
          <div class="w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center group-hover:bg-amber-400 transition-colors">
            <svg class="w-5 h-5 text-[#0a0f0d]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </div>
        </NuxtLink>
      </div>
    </div>

    <!-- Lightbox Modal -->
    <Teleport to="body">
      <Transition name="lightbox">
        <div
          v-if="lightboxOpen && lightboxProject"
          class="fixed inset-0 z-50 bg-[#0a0f0d]/95 backdrop-blur-xl flex items-center justify-center p-4"
          @click.self="closeLightbox"
        >
          <!-- Close Button -->
          <button
            @click="closeLightbox"
            class="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <!-- Navigation -->
          <button
            @click="prevProject"
            class="absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            @click="nextProject"
            class="absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <!-- Content -->
          <div class="w-full max-w-5xl">
            <Transition name="slide" mode="out-in">
              <div :key="lightboxProject.id" class="grid lg:grid-cols-2 gap-8 items-center">
                <!-- Image -->
                <div class="relative rounded-2xl overflow-hidden aspect-[4/3]">
                  <img
                    :src="lightboxProject.image"
                    :alt="lightboxProject.title"
                    class="w-full h-full object-cover"
                  />
                </div>

                <!-- Info -->
                <div class="space-y-6">
                  <div>
                    <span class="text-amber-400 text-sm font-medium uppercase tracking-wider">{{ lightboxProject.category }}</span>
                    <h3 class="text-3xl lg:text-4xl font-light text-white mt-2">{{ lightboxProject.title }}</h3>
                  </div>

                  <div class="flex items-center gap-6 text-white/60">
                    <div class="flex items-center gap-2">
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      </svg>
                      <span>{{ lightboxProject.location }}</span>
                    </div>
                    <div class="flex items-center gap-2">
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <span>{{ lightboxProject.year }}</span>
                    </div>
                  </div>

                  <p class="text-white/50 leading-relaxed">
                    A stunning transformation that showcases our expertise in {{ lightboxProject.category.toLowerCase() }}. This project in {{ lightboxProject.location }} exemplifies our commitment to creating beautiful, functional outdoor spaces.
                  </p>

                  <NuxtLink
                    :to="`/portfolio/${lightboxProject.title.toLowerCase().replace(/ /g, '-')}`"
                    class="inline-flex items-center gap-3 px-6 py-3 bg-amber-500 text-[#0a0f0d] font-semibold rounded-full hover:bg-amber-400 transition-colors"
                  >
                    View Full Project
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </NuxtLink>
                </div>
              </div>
            </Transition>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<style scoped>
.text-gradient-gold {
  background: linear-gradient(135deg, #d4af37 0%, #f5d76e 50%, #d4af37 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Lightbox transitions */
.lightbox-enter-active,
.lightbox-leave-active {
  transition: opacity 0.3s ease;
}

.lightbox-enter-from,
.lightbox-leave-to {
  opacity: 0;
}

/* Slide transition for lightbox content */
.slide-enter-active,
.slide-leave-active {
  transition: all 0.3s ease;
}

.slide-enter-from {
  opacity: 0;
  transform: translateX(30px);
}

.slide-leave-to {
  opacity: 0;
  transform: translateX(-30px);
}
</style>
