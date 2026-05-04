<script setup lang="ts">
definePageMeta({
  layout: 'super-admin'
})

const { data: moduleRegistry } = await useFetch('/api/module-registry')

const modules = computed(() => {
  return Object.entries(moduleRegistry.value?.modules || {}).map(([key, value]: [string, any]) => ({
    id: key,
    ...value
  }))
})
</script>

<template>
  <div>
    <!-- Header -->
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-white mb-2">Modules</h1>
      <p class="text-white/50">Browse all available modules and their variants.</p>
    </div>

    <!-- Modules Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="module in modules"
        :key="module.id"
        class="bg-white/5 border border-white/10 rounded-2xl overflow-hidden"
      >
        <!-- Module Header -->
        <div class="p-6 border-b border-white/10">
          <div class="flex items-center gap-3 mb-3">
            <div class="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center">
              <svg class="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6z" />
              </svg>
            </div>
            <div>
              <h3 class="text-lg font-semibold text-white">{{ module.name }}</h3>
              <p class="text-white/40 text-sm">{{ module.variants?.length || 0 }} variant(s)</p>
            </div>
          </div>
          <p class="text-white/50 text-sm">{{ module.description }}</p>
        </div>

        <!-- Variants List -->
        <div class="p-4 space-y-3">
          <div
            v-for="variant in module.variants"
            :key="variant.id"
            class="flex items-center gap-3 p-3 bg-white/5 rounded-xl"
          >
            <div class="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center overflow-hidden flex-shrink-0">
              <svg class="w-6 h-6 text-white/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div class="flex-1 min-w-0">
              <div class="text-white font-medium text-sm truncate">{{ variant.name }}</div>
              <div class="text-white/40 text-xs truncate">{{ variant.component }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-if="modules.length === 0" class="text-center py-12">
      <div class="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-4">
        <svg class="w-8 h-8 text-white/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
        </svg>
      </div>
      <p class="text-white/50">No modules found in the registry.</p>
    </div>
  </div>
</template>
