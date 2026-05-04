<script setup lang="ts">
definePageMeta({
  layout: 'super-admin'
})

const { data: siteConfig } = await useFetch('/api/site-config')
const { data: moduleRegistry } = await useFetch('/api/module-registry')

const selectedPage = ref('home')
const exportedCode = ref('')
const isGenerating = ref(false)

const pages = computed(() => {
  return Object.keys(siteConfig.value?.pages || {})
})

const getVariant = (moduleId: string, variantId: string) => {
  const module = moduleRegistry.value?.modules?.[moduleId]
  return module?.variants?.find((v: any) => v.id === variantId)
}

const generateCode = () => {
  isGenerating.value = true

  const pageConfig = siteConfig.value?.pages?.[selectedPage.value]
  if (!pageConfig) {
    exportedCode.value = '// No configuration found for this page'
    isGenerating.value = false
    return
  }

  const enabledSections = pageConfig.sections
    .filter((s: any) => s.enabled)
    .sort((a: any, b: any) => a.order - b.order)

  // Generate imports
  const imports = enabledSections.map((section: any) => {
    const variant = getVariant(section.module, section.variant)
    return variant?.component || `Home${section.module.charAt(0).toUpperCase() + section.module.slice(1)}`
  })

  // Generate template
  const components = enabledSections.map((section: any) => {
    const variant = getVariant(section.module, section.variant)
    const componentName = variant?.component || `Home${section.module.charAt(0).toUpperCase() + section.module.slice(1)}`
    return `    <${componentName} :content="pageContent" />`
  }).join('\n')

  const code = `<script setup>
const { data: pageContent } = await useFetch('/api/${selectedPage.value}-page', {
  key: '${selectedPage.value}-page',
  default: () => ({}),
  getCachedData: () => undefined
})
<\/script>

<template>
  <div>
${components}
  </div>
</template>
`

  exportedCode.value = code
  isGenerating.value = false
}

const copyToClipboard = async () => {
  await navigator.clipboard.writeText(exportedCode.value)
}

// Generate on page change
watch(selectedPage, generateCode, { immediate: true })
</script>

<template>
  <div>
    <!-- Header -->
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-white mb-2">Export</h1>
      <p class="text-white/50">Generate Vue component code from your page configuration.</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Settings -->
      <div>
        <h2 class="text-lg font-semibold text-white mb-4">Export Settings</h2>

        <div class="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-6">
          <!-- Page Selector -->
          <div>
            <label class="block text-white/70 text-sm font-medium mb-2">Select Page</label>
            <select
              v-model="selectedPage"
              class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none"
            >
              <option v-for="page in pages" :key="page" :value="page">
                {{ page.charAt(0).toUpperCase() + page.slice(1) }}
              </option>
            </select>
          </div>

          <!-- Info -->
          <div class="p-4 bg-purple-500/10 border border-purple-500/20 rounded-xl">
            <div class="flex items-start gap-3">
              <svg class="w-5 h-5 text-purple-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div class="text-sm">
                <p class="text-purple-400 font-medium mb-1">How to use</p>
                <p class="text-white/50">
                  Copy the generated code and paste it into your page file (e.g., <code class="text-purple-300">pages/index.vue</code>).
                </p>
              </div>
            </div>
          </div>

          <!-- Regenerate Button -->
          <button
            @click="generateCode"
            :disabled="isGenerating"
            class="w-full py-3 px-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white font-semibold rounded-xl transition-all disabled:opacity-50"
          >
            {{ isGenerating ? 'Generating...' : 'Regenerate Code' }}
          </button>
        </div>
      </div>

      <!-- Code Output -->
      <div class="lg:col-span-2">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-lg font-semibold text-white">Generated Code</h2>
          <button
            @click="copyToClipboard"
            class="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-sm rounded-lg transition-colors"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            Copy
          </button>
        </div>

        <div class="bg-[#0d0d0d] border border-white/10 rounded-2xl overflow-hidden">
          <div class="flex items-center gap-2 px-4 py-3 bg-white/5 border-b border-white/10">
            <div class="w-3 h-3 rounded-full bg-red-500/50"></div>
            <div class="w-3 h-3 rounded-full bg-yellow-500/50"></div>
            <div class="w-3 h-3 rounded-full bg-green-500/50"></div>
            <span class="text-white/40 text-sm ml-2">{{ selectedPage }}.vue</span>
          </div>
          <pre class="p-4 text-sm text-white/80 overflow-x-auto"><code>{{ exportedCode }}</code></pre>
        </div>
      </div>
    </div>
  </div>
</template>
