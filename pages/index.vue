<script setup lang="ts">
const { data: homeContent } = await useFetch('/api/home-page', {
  key: 'home-page',
  default: () => ({}),
  getCachedData: () => undefined
})

const { data: siteConfig } = await useFetch<any>('/api/site-config', {
  key: 'site-config'
})

// Component mapping for variants
const componentMap: Record<string, any> = {
  'hero-v1': resolveComponent('HomeHero'),
  'hero-v2': resolveComponent('HomeHeroV2'),
  'hero-v3': resolveComponent('HomeHeroV3'),
  'services-v1': resolveComponent('HomeServices'),
  'services-v2': resolveComponent('HomeServicesV2'),
  'about-v1': resolveComponent('HomeAbout'),
  'about-v2': resolveComponent('HomeAboutV2'),
  'gallery-v1': resolveComponent('HomeGallery'),
  'gallery-v2': resolveComponent('HomeGalleryV2'),
  'testimonials-v1': resolveComponent('HomeTestimonials'),
  'cta-v1': resolveComponent('HomeCTA'),
}

// Default sections if no config
const defaultSections = [
  { module: 'hero', variant: 'hero-v1', enabled: true, order: 1 },
  { module: 'services', variant: 'services-v1', enabled: true, order: 2 },
  { module: 'about', variant: 'about-v1', enabled: true, order: 3 },
  { module: 'gallery', variant: 'gallery-v1', enabled: true, order: 4 },
  { module: 'testimonials', variant: 'testimonials-v1', enabled: true, order: 5 },
  { module: 'cta', variant: 'cta-v1', enabled: true, order: 6 },
]

// Get enabled sections with their variants
const enabledSections = computed(() => {
  const page = siteConfig.value?.pages?.home
  const sections = page?.sections?.length ? page.sections : defaultSections

  return sections
    .filter((s: any) => s.enabled)
    .sort((a: any, b: any) => a.order - b.order)
})

// Resolve component for a section
const getComponent = (variant: string) => {
  return componentMap[variant] || null
}
</script>

<template>
  <div>
    <template v-for="section in enabledSections" :key="section.module">
      <component
        :is="getComponent(section.variant)"
        :content="homeContent"
      />
    </template>
  </div>
</template>
