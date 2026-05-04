<script setup>
const { data: servicesContent } = await useFetch('/api/services-page', {
  key: 'services-page',
  default: () => ({}),
  getCachedData: () => undefined
})

const content = computed(() => ({
  heroTitle: servicesContent.value?.heroTitle || 'Our Services',
  heroSubtitle: servicesContent.value?.heroSubtitle || 'Comprehensive landscaping solutions for every outdoor space',
  heroImage: servicesContent.value?.heroImage || 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=1920&q=80',
  services: servicesContent.value?.services || [
    {
      id: 'design',
      title: 'Landscape Design',
      description: 'Our expert designers create custom plans that transform your outdoor vision into reality. We consider your lifestyle, preferences, and property characteristics to develop a cohesive design.',
      features: ['3D design renderings', 'Plant selection', 'Hardscape planning', 'Lighting design'],
      image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&q=80'
    },
    {
      id: 'lawn',
      title: 'Lawn Care',
      description: 'Keep your lawn lush and healthy with our comprehensive maintenance programs. From regular mowing to seasonal treatments, we handle every aspect of lawn care.',
      features: ['Weekly mowing', 'Fertilization', 'Weed control', 'Aeration'],
      image: 'https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?w=800&q=80'
    },
    {
      id: 'hardscape',
      title: 'Hardscaping',
      description: 'Add structure and functionality to your outdoor space with our hardscaping services. We build patios, walkways, retaining walls, and outdoor living areas.',
      features: ['Patios & decks', 'Stone walkways', 'Retaining walls', 'Outdoor kitchens'],
      image: 'https://images.unsplash.com/photo-1598902108854-10e335adac99?w=800&q=80'
    },
    {
      id: 'irrigation',
      title: 'Irrigation',
      description: 'Efficient irrigation is essential for a healthy landscape. We design, install, and maintain smart irrigation systems that save water and keep plants thriving.',
      features: ['Smart controllers', 'Drip irrigation', 'System repairs', 'Winterization'],
      image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80'
    }
  ]
}))
</script>

<template>
  <div>
    <!-- Hero Section -->
    <section class="relative h-[60vh] min-h-[400px] flex items-center pt-20">
      <div class="absolute inset-0">
        <img
          :src="content.heroImage"
          :alt="content.heroTitle"
          class="w-full h-full object-cover"
        />
        <div class="absolute inset-0 bg-dark/80"></div>
      </div>
      <div class="relative container-custom text-center">
        <h1 class="display text-5xl md:text-6xl lg:text-7xl tracking-tight text-white mb-4" data-aos="fade-up">
          <span class="font-light">Our </span>
          <span class="italic text-gradient-gold pr-1">Services</span>
        </h1>
        <p class="text-xl text-white/70 max-w-2xl mx-auto" data-aos="fade-up" data-aos-delay="100">
          {{ content.heroSubtitle }}
        </p>
      </div>
    </section>

    <!-- Services List -->
    <section class="section-padding bg-dark">
      <div class="container-custom">
        <div class="space-y-20">
          <div
            v-for="(service, index) in content.services"
            :key="service.id"
            :id="service.id"
            class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          >
            <!-- Image -->
            <div
              :class="index % 2 === 1 ? 'lg:order-2' : ''"
              data-aos="fade-right"
            >
              <div class="rounded-2xl overflow-hidden">
                <img
                  :src="service.image"
                  :alt="service.title"
                  class="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>

            <!-- Content -->
            <div
              :class="index % 2 === 1 ? 'lg:order-1' : ''"
              data-aos="fade-left"
            >
              <h2 class="display text-2xl md:text-3xl lg:text-4xl tracking-tight text-white mb-4">{{ service.title }}</h2>
              <p class="text-white/60 leading-relaxed mb-6">{{ service.description }}</p>

              <!-- Features -->
              <ul class="grid grid-cols-2 gap-3 mb-8">
                <li
                  v-for="feature in service.features"
                  :key="feature"
                  class="flex items-center gap-2"
                >
                  <svg class="w-4 h-4 text-accent flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span class="text-white/70 text-sm">{{ feature }}</span>
                </li>
              </ul>

              <NuxtLink to="/contact" class="btn-primary">
                Get a Quote
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Process Section -->
    <section class="section-padding bg-dark-50">
      <div class="container-custom">
        <div class="text-center mb-12" data-aos="fade-up">
          <span class="text-accent text-sm font-medium uppercase tracking-wider">How It Works</span>
          <h2 class="display text-3xl md:text-4xl lg:text-5xl tracking-tight text-white mt-3">
            <span class="font-light">Our </span>
            <span class="italic text-gradient-primary pr-1">Process</span>
          </h2>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div
            v-for="(step, index) in [
              { number: '01', title: 'Consultation', description: 'We discuss your vision, needs, and budget.' },
              { number: '02', title: 'Design', description: 'Our team creates a custom plan for you.' },
              { number: '03', title: 'Installation', description: 'Skilled craftsmen bring it to life.' },
              { number: '04', title: 'Enjoyment', description: 'Relax in your beautiful new space.' }
            ]"
            :key="step.number"
            class="text-center"
            data-aos="fade-up"
            :data-aos-delay="index * 100"
          >
            <div class="text-5xl font-bold text-accent/30 mb-4">{{ step.number }}</div>
            <h3 class="text-lg font-semibold text-white mb-2">{{ step.title }}</h3>
            <p class="text-white/50 text-sm">{{ step.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <HomeCTA />
  </div>
</template>
