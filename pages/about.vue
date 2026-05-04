<script setup>
const { data: aboutContent } = await useFetch('/api/about-page', {
  key: 'about-page',
  default: () => ({}),
  getCachedData: () => undefined
})

const content = computed(() => ({
  heroTitle: aboutContent.value?.heroTitle || 'About GreenScape',
  heroSubtitle: aboutContent.value?.heroSubtitle || 'Our Story, Our Passion, Our Commitment',
  heroImage: aboutContent.value?.heroImage || 'https://images.unsplash.com/photo-1557429287-b2e26467fc2b?w=1920&q=80',
  storyTitle: aboutContent.value?.storyTitle || 'Our Story',
  storyContent: aboutContent.value?.storyContent || 'Founded in 2008, GreenScape began with a simple mission: to create beautiful, sustainable outdoor spaces that enhance the lives of our clients. What started as a small lawn care operation has grown into a full-service landscaping company, but our core values remain the same.',
  storyContent2: aboutContent.value?.storyContent2 || 'We believe that a well-designed landscape is more than just plants and hardscape—it\'s an extension of your home, a place for family gatherings, quiet reflection, and connection with nature.',
  missionTitle: aboutContent.value?.missionTitle || 'Our Mission',
  missionContent: aboutContent.value?.missionContent || 'To transform outdoor spaces into beautiful, functional environments that bring joy to our clients and enhance property values while respecting and preserving the natural environment.',
  teamImage: aboutContent.value?.teamImage || 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80',
  values: aboutContent.value?.values || [
    { title: 'Quality', description: 'We take pride in every detail, using premium materials.' },
    { title: 'Customer Focus', description: 'Your vision drives our work. We listen and deliver.' },
    { title: 'Sustainability', description: 'Eco-friendly practices for a better world.' },
    { title: 'Integrity', description: 'Honest pricing and reliable service always.' }
  ],
  stats: aboutContent.value?.stats || [
    { number: '15+', label: 'Years Experience' },
    { number: '500+', label: 'Projects Completed' },
    { number: '50+', label: 'Team Members' },
    { number: '98%', label: 'Client Satisfaction' }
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
          <span class="font-light">About </span>
          <span class="italic text-gradient-gold pr-1">GreenScape</span>
        </h1>
        <p class="text-xl text-white/70 max-w-2xl mx-auto" data-aos="fade-up" data-aos-delay="100">
          {{ content.heroSubtitle }}
        </p>
      </div>
    </section>

    <!-- Story Section -->
    <section class="section-padding bg-dark">
      <div class="container-custom">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div data-aos="fade-right">
            <span class="text-accent text-sm font-medium uppercase tracking-wider">Who We Are</span>
            <h2 class="display text-3xl md:text-4xl lg:text-5xl tracking-tight text-white mt-3 mb-6">
              <span class="font-light">Our </span>
              <span class="italic text-gradient-primary pr-1">Story</span>
            </h2>
            <p class="text-white/60 leading-relaxed mb-6">{{ content.storyContent }}</p>
            <p class="text-white/60 leading-relaxed">{{ content.storyContent2 }}</p>
          </div>
          <div class="relative" data-aos="fade-left">
            <div class="rounded-2xl overflow-hidden">
              <img
                :src="content.teamImage"
                alt="Our Team"
                class="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="py-16 bg-dark-50">
      <div class="container-custom">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div
            v-for="(stat, index) in content.stats"
            :key="stat.label"
            class="text-center"
            data-aos="fade-up"
            :data-aos-delay="index * 100"
          >
            <div class="text-4xl md:text-5xl font-bold text-accent mb-2">{{ stat.number }}</div>
            <div class="text-white/50 text-sm uppercase tracking-wider">{{ stat.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Mission Section -->
    <section class="section-padding bg-dark">
      <div class="container-custom">
        <div class="max-w-3xl mx-auto text-center" data-aos="fade-up">
          <span class="text-accent text-sm font-medium uppercase tracking-wider">Our Purpose</span>
          <h2 class="display text-3xl md:text-4xl lg:text-5xl tracking-tight text-white mt-3 mb-6">
            <span class="font-light">Our </span>
            <span class="italic text-gradient-primary pr-1">Mission</span>
          </h2>
          <p class="text-white/60 text-lg leading-relaxed">{{ content.missionContent }}</p>
        </div>
      </div>
    </section>

    <!-- Values Section -->
    <section class="section-padding bg-dark-50">
      <div class="container-custom">
        <div class="text-center mb-12" data-aos="fade-up">
          <span class="text-accent text-sm font-medium uppercase tracking-wider">What Drives Us</span>
          <h2 class="display text-3xl md:text-4xl lg:text-5xl tracking-tight text-white mt-3">
            <span class="font-light">Our Core </span>
            <span class="italic text-gradient-primary pr-1">Values</span>
          </h2>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            v-for="(value, index) in content.values"
            :key="value.title"
            class="text-center p-6 bg-dark rounded-2xl border border-white/5 hover:border-accent/30 transition-colors"
            data-aos="fade-up"
            :data-aos-delay="index * 100"
          >
            <div class="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 class="text-lg font-semibold text-white mb-2">{{ value.title }}</h3>
            <p class="text-white/50 text-sm">{{ value.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <HomeCTA />
  </div>
</template>
