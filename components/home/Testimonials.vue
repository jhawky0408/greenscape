<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  content: {
    type: Object,
    default: () => ({})
  }
})

const defaultTestimonials = [
  {
    quote: 'GreenScape transformed our backyard into an absolute paradise. Their attention to detail and creative vision exceeded every expectation we had.',
    author: 'Sarah Johnson',
    role: 'Homeowner',
    location: 'Malibu, CA',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
    project: 'Coastal Garden',
    featured: true
  },
  {
    quote: 'Professional, reliable, and incredibly talented. The team took our vague ideas and turned them into a stunning landscape design.',
    author: 'Michael Chen',
    role: 'Property Manager',
    location: 'Beverly Hills, CA',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    project: 'Estate Grounds'
  },
  {
    quote: 'From the initial consultation to the final walkthrough, GreenScape was exceptional. They stayed on budget and the quality is outstanding.',
    author: 'Emily Rodriguez',
    role: 'Business Owner',
    location: 'Santa Monica, CA',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
    project: 'Commercial Plaza'
  },
  {
    quote: 'The best investment we\'ve made in our home. Our outdoor space is now our favorite room. Absolutely stunning work.',
    author: 'David Park',
    role: 'Architect',
    location: 'Pasadena, CA',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
    project: 'Modern Courtyard'
  },
  {
    quote: 'They understood our vision immediately. The native plant garden they created is not only beautiful but sustainable and low-maintenance.',
    author: 'Lisa Thompson',
    role: 'Environmental Consultant',
    location: 'Ojai, CA',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80',
    project: 'Native Meadow'
  },
  {
    quote: 'Five stars isn\'t enough. Our neighbors constantly ask who did our landscaping. GreenScape is in a league of their own.',
    author: 'Robert Martinez',
    role: 'Tech Executive',
    location: 'Palo Alto, CA',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
    project: 'Silicon Valley Estate'
  }
]

const testimonials = computed(() => props.content?.testimonials || defaultTestimonials)
const featuredTestimonial = computed(() => testimonials.value.find(t => t.featured) || testimonials.value[0])
const marqueeTestimonials = computed(() => testimonials.value.filter(t => !t.featured))

const isPaused = ref(false)
</script>

<template>
  <section class="relative py-24 lg:py-32 bg-[#080c0a] overflow-hidden">
    <!-- Background Elements -->
    <div class="absolute inset-0">
      <!-- Large gradient orb -->
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-gradient-radial from-emerald-900/20 via-transparent to-transparent rounded-full"></div>
      
      <!-- Grid pattern -->
      <div class="absolute inset-0 opacity-[0.03]" 
           style="background-image: linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px); background-size: 80px 80px;">
      </div>
    </div>

    <!-- Giant Quotation Mark - Decorative -->
    <div class="absolute top-20 left-10 lg:left-20 opacity-[0.03] pointer-events-none">
      <svg class="w-64 h-64 lg:w-96 lg:h-96 text-white" viewBox="0 0 24 24" fill="currentColor">
        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
      </svg>
    </div>

    <div class="relative">
      <!-- Section Header -->
      <div class="container mx-auto px-6 lg:px-12 mb-16">
        <div
          class="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8"
          data-aos="fade-up"
        >
          <div>
            <div class="flex items-center gap-3 mb-6">
              <div class="flex -space-x-2">
                <img 
                  v-for="(t, i) in testimonials.slice(0, 4)" 
                  :key="i"
                  :src="t.image" 
                  :alt="t.author"
                  class="w-8 h-8 rounded-full border-2 border-[#080c0a] object-cover"
                />
              </div>
              <span class="text-white/60 text-sm">Trusted by 2,800+ homeowners</span>
            </div>
            <h2
              class="display text-4xl md:text-5xl lg:text-6xl tracking-tight"
            >
              <span class="font-light text-white">Client </span>
              <span class="italic text-gradient-primary pr-1">Stories</span>
            </h2>
          </div>

          <!-- Rating summary -->
          <div class="flex items-center gap-6 p-6 rounded-2xl bg-white/[0.02] border border-white/5">
            <div class="text-center">
              <div class="text-4xl font-bold text-white">4.9</div>
              <div class="flex gap-0.5 mt-1">
                <svg v-for="i in 5" :key="i" class="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
              </div>
            </div>
            <div class="w-px h-12 bg-white/10"></div>
            <div>
              <div class="text-white/50 text-sm">Average rating</div>
              <div class="text-white text-sm">from 500+ reviews</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Featured Testimonial - Editorial Style -->
      <div class="container mx-auto px-6 lg:px-12 mb-20">
        <div
          class="relative"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          <div class="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <!-- Image Side -->
            <div class="lg:col-span-5 relative">
              <div class="relative">
                <!-- Main image -->
                <div class="relative rounded-3xl overflow-hidden aspect-[4/5]">
                  <img
                    :src="featuredTestimonial.image"
                    :alt="featuredTestimonial.author"
                    class="w-full h-full object-cover"
                  />
                  <div class="absolute inset-0 bg-gradient-to-t from-[#080c0a]/80 via-transparent to-transparent"></div>
                </div>

                <!-- Floating project card -->
                <div class="absolute -bottom-6 -right-6 lg:right-auto lg:-left-6 p-4 rounded-2xl bg-[#0a0f0d] border border-white/10 shadow-2xl">
                  <div class="flex items-center gap-3">
                    <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500/20 to-emerald-500/20 flex items-center justify-center">
                      <svg class="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                      </svg>
                    </div>
                    <div>
                      <div class="text-white font-medium text-sm">{{ featuredTestimonial.project }}</div>
                      <div class="text-white/50 text-xs">{{ featuredTestimonial.location }}</div>
                    </div>
                  </div>
                </div>

                <!-- Decorative frame -->
                <div class="absolute -top-4 -left-4 w-24 h-24 border-l-2 border-t-2 border-amber-500/30 rounded-tl-3xl"></div>
              </div>
            </div>

            <!-- Content Side -->
            <div class="lg:col-span-7 lg:pl-8">
              <!-- Large Quote -->
              <div class="relative">
                <svg class="absolute -top-8 -left-4 w-16 h-16 text-amber-500/20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                </svg>
                <blockquote
                  class="text-2xl md:text-3xl lg:text-4xl text-white font-light leading-relaxed mb-8"
                >
                  "{{ featuredTestimonial.quote }}"
                </blockquote>
              </div>

              <!-- Author info -->
              <div class="flex items-center gap-4">
                <div class="w-px h-16 bg-gradient-to-b from-amber-500 to-emerald-500"></div>
                <div>
                  <div class="text-xl text-white font-semibold">{{ featuredTestimonial.author }}</div>
                  <div class="text-white/50">{{ featuredTestimonial.role }} · {{ featuredTestimonial.location }}</div>
                </div>
              </div>

              <!-- Stars -->
              <div class="flex items-center gap-2 mt-6">
                <div class="flex gap-1">
                  <svg v-for="i in 5" :key="i" class="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
                </div>
                <span class="text-white/40 text-sm">Verified Client</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Infinite Marquee -->
      <div
        class="relative"
        data-aos="fade-up"
        data-aos-delay="300"
        @mouseenter="isPaused = true"
        @mouseleave="isPaused = false"
      >
        <!-- Gradient masks -->
        <div class="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#080c0a] to-transparent z-10 pointer-events-none"></div>
        <div class="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#080c0a] to-transparent z-10 pointer-events-none"></div>

        <!-- Marquee Track -->
        <div class="flex overflow-hidden">
          <div 
            :class="['flex gap-6 animate-marquee', isPaused ? 'pause-animation' : '']"
          >
            <!-- First set -->
            <div 
              v-for="(testimonial, index) in marqueeTestimonials" 
              :key="'a-' + index"
              class="flex-shrink-0 w-[400px] p-6 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-sm hover:bg-white/[0.05] hover:border-white/10 transition-all duration-300 group"
            >
              <!-- Quote -->
              <p class="text-white/70 leading-relaxed mb-6 line-clamp-3 group-hover:text-white/90 transition-colors">
                "{{ testimonial.quote }}"
              </p>
              
              <!-- Author -->
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-3">
                  <img
                    :src="testimonial.image"
                    :alt="testimonial.author"
                    class="w-10 h-10 rounded-full object-cover ring-2 ring-white/10"
                  />
                  <div>
                    <div class="text-white font-medium text-sm">{{ testimonial.author }}</div>
                    <div class="text-white/40 text-xs">{{ testimonial.role }}</div>
                  </div>
                </div>
                <div class="flex gap-0.5">
                  <svg v-for="i in 5" :key="i" class="w-3 h-3 text-amber-400/80" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
                </div>
              </div>
            </div>

            <!-- Duplicate set for seamless loop -->
            <div 
              v-for="(testimonial, index) in marqueeTestimonials" 
              :key="'b-' + index"
              class="flex-shrink-0 w-[400px] p-6 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-sm hover:bg-white/[0.05] hover:border-white/10 transition-all duration-300 group"
            >
              <p class="text-white/70 leading-relaxed mb-6 line-clamp-3 group-hover:text-white/90 transition-colors">
                "{{ testimonial.quote }}"
              </p>
              
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-3">
                  <img
                    :src="testimonial.image"
                    :alt="testimonial.author"
                    class="w-10 h-10 rounded-full object-cover ring-2 ring-white/10"
                  />
                  <div>
                    <div class="text-white font-medium text-sm">{{ testimonial.author }}</div>
                    <div class="text-white/40 text-xs">{{ testimonial.role }}</div>
                  </div>
                </div>
                <div class="flex gap-0.5">
                  <svg v-for="i in 5" :key="i" class="w-3 h-3 text-amber-400/80" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Pause indicator -->
        <div 
          :class="['absolute bottom-full left-1/2 -translate-x-1/2 mb-4 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm text-white/60 text-xs transition-all duration-300', isPaused ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2']"
        >
          Paused
        </div>
      </div>

      <!-- Bottom CTA -->
      <div class="container mx-auto px-6 lg:px-12 mt-16">
        <div
          class="flex flex-col sm:flex-row items-center justify-center gap-6"
          data-aos="fade-up"
          data-aos-delay="400"
        >
          <p class="text-white/50">Join thousands of happy homeowners</p>
          <NuxtLink 
            to="/contact" 
            class="group flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 transition-all duration-300"
          >
            <span class="text-[#080c0a] font-semibold">Start Your Project</span>
            <svg class="w-5 h-5 text-[#080c0a] transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
@keyframes marquee {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

.animate-marquee {
  animation: marquee 40s linear infinite;
}

.pause-animation {
  animation-play-state: paused;
}

.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.bg-gradient-radial {
  background: radial-gradient(circle, var(--tw-gradient-stops));
}
</style>