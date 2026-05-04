<script setup lang="ts">
definePageMeta({
  layout: 'super-admin'
})

const { data: siteConfig, refresh } = await useFetch('/api/site-config')

const pages = computed(() => {
  const config = siteConfig.value?.pages || {}
  return Object.entries(config).map(([key, value]: [string, any]) => ({
    slug: key,
    title: value.title || key.charAt(0).toUpperCase() + key.slice(1),
    sectionsCount: value.sections?.length || 0,
    enabledCount: value.sections?.filter((s: any) => s.enabled).length || 0
  }))
})

const availablePages = [
  { slug: 'home', title: 'Homepage', description: 'Main landing page' },
  { slug: 'about', title: 'About Page', description: 'Company information' },
  { slug: 'services', title: 'Services Page', description: 'Service listings' },
  { slug: 'contact', title: 'Contact Page', description: 'Contact form and info' },
]

const getPageConfig = (slug: string) => {
  return pages.value.find(p => p.slug === slug)
}
</script>

<template>
  <div>
    <!-- Header -->
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-white mb-2">Pages</h1>
      <p class="text-white/50">Configure which modules and variants appear on each page.</p>
    </div>

    <!-- Pages Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <NuxtLink
        v-for="page in availablePages"
        :key="page.slug"
        :to="`/super-admin/pages/${page.slug}`"
        class="group relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-purple-500/30 transition-all duration-200"
      >
        <!-- Page Icon -->
        <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center mb-4">
          <svg v-if="page.slug === 'home'" class="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          <svg v-else-if="page.slug === 'about'" class="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <svg v-else-if="page.slug === 'services'" class="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          <svg v-else class="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>

        <!-- Page Info -->
        <h3 class="text-xl font-semibold text-white mb-1">{{ page.title }}</h3>
        <p class="text-white/50 text-sm mb-4">{{ page.description }}</p>

        <!-- Stats -->
        <div v-if="getPageConfig(page.slug)" class="flex items-center gap-4 text-sm">
          <span class="text-white/60">
            <span class="text-white font-medium">{{ getPageConfig(page.slug)?.enabledCount }}</span>
            / {{ getPageConfig(page.slug)?.sectionsCount }} sections enabled
          </span>
        </div>
        <div v-else class="text-sm text-white/40">
          Not configured yet
        </div>

        <!-- Arrow -->
        <div class="absolute top-6 right-6 w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-purple-500/20 transition-all">
          <svg class="w-4 h-4 text-white/30 group-hover:text-purple-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </NuxtLink>
    </div>
  </div>
</template>
