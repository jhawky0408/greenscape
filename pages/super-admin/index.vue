<script setup lang="ts">
definePageMeta({
  layout: 'super-admin'
})

const { data: siteConfig } = await useFetch('/api/site-config')
const { data: moduleRegistry } = await useFetch('/api/module-registry')

const stats = computed(() => [
  {
    label: 'Pages Configured',
    value: Object.keys(siteConfig.value?.pages || {}).length,
    icon: 'pages',
    color: 'purple'
  },
  {
    label: 'Available Modules',
    value: Object.keys(moduleRegistry.value?.modules || {}).length,
    icon: 'modules',
    color: 'pink'
  },
  {
    label: 'Total Variants',
    value: Object.values(moduleRegistry.value?.modules || {}).reduce((acc: number, m: any) => acc + (m.variants?.length || 0), 0),
    icon: 'variants',
    color: 'blue'
  }
])

const quickActions = [
  { name: 'Edit Homepage', path: '/super-admin/pages/home', icon: 'home' },
  { name: 'Browse Modules', path: '/super-admin/modules', icon: 'modules' },
  { name: 'Export Site', path: '/super-admin/export', icon: 'export' },
]
</script>

<template>
  <div>
    <!-- Header -->
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-white mb-2">Dashboard</h1>
      <p class="text-white/50">Welcome to the Super Admin panel. Manage your site templates and modules.</p>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div
        v-for="stat in stats"
        :key="stat.label"
        class="bg-white/5 border border-white/10 rounded-2xl p-6"
      >
        <div class="flex items-center justify-between mb-4">
          <div
            :class="[
              'w-12 h-12 rounded-xl flex items-center justify-center',
              stat.color === 'purple' ? 'bg-purple-500/20' : '',
              stat.color === 'pink' ? 'bg-pink-500/20' : '',
              stat.color === 'blue' ? 'bg-blue-500/20' : ''
            ]"
          >
            <svg v-if="stat.icon === 'pages'" :class="['w-6 h-6', stat.color === 'purple' ? 'text-purple-400' : 'text-white/60']" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            <svg v-else-if="stat.icon === 'modules'" :class="['w-6 h-6', stat.color === 'pink' ? 'text-pink-400' : 'text-white/60']" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
            <svg v-else :class="['w-6 h-6', stat.color === 'blue' ? 'text-blue-400' : 'text-white/60']" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
            </svg>
          </div>
        </div>
        <div class="text-4xl font-bold text-white mb-1">{{ stat.value }}</div>
        <div class="text-white/50 text-sm">{{ stat.label }}</div>
      </div>
    </div>

    <!-- Quick Actions -->
    <div class="mb-8">
      <h2 class="text-xl font-semibold text-white mb-4">Quick Actions</h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <NuxtLink
          v-for="action in quickActions"
          :key="action.path"
          :to="action.path"
          class="group flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-purple-500/30 transition-all duration-200"
        >
          <div class="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center group-hover:from-purple-500/30 group-hover:to-pink-500/30 transition-all">
            <svg v-if="action.icon === 'home'" class="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <svg v-else-if="action.icon === 'modules'" class="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
            <svg v-else class="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
            </svg>
          </div>
          <div>
            <div class="text-white font-medium">{{ action.name }}</div>
          </div>
          <svg class="w-5 h-5 text-white/30 ml-auto group-hover:text-purple-400 group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </NuxtLink>
      </div>
    </div>

    <!-- Getting Started -->
    <div class="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-2xl p-6">
      <h3 class="text-lg font-semibold text-white mb-2">Getting Started</h3>
      <p class="text-white/60 mb-4">
        Use this panel to configure which modules and variants appear on each page of your site.
        Changes are saved to a config file and can be exported as Vue code.
      </p>
      <div class="flex flex-wrap gap-3">
        <NuxtLink to="/super-admin/pages" class="px-4 py-2 bg-purple-500 hover:bg-purple-400 text-white text-sm font-medium rounded-lg transition-colors">
          Configure Pages
        </NuxtLink>
        <NuxtLink to="/super-admin/modules" class="px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-sm font-medium rounded-lg transition-colors">
          View Modules
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
