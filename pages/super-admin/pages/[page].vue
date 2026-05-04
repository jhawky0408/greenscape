<script setup lang="ts">
definePageMeta({
  layout: 'super-admin'
})

const route = useRoute()
const pageSlug = route.params.page as string

const { data: siteConfig, refresh: refreshConfig } = await useFetch('/api/site-config')
const { data: moduleRegistry } = await useFetch('/api/module-registry')

const pageConfig = computed(() => siteConfig.value?.pages?.[pageSlug] || { sections: [] })
const sections = ref<any[]>([])

// Initialize sections from config
watchEffect(() => {
  if (pageConfig.value?.sections) {
    sections.value = [...pageConfig.value.sections].sort((a, b) => a.order - b.order)
  }
})

const availableModules = computed(() => {
  return Object.entries(moduleRegistry.value?.modules || {}).map(([key, value]: [string, any]) => ({
    id: key,
    ...value
  }))
})

const getModule = (moduleId: string) => {
  return moduleRegistry.value?.modules?.[moduleId]
}

const getVariant = (moduleId: string, variantId: string) => {
  const module = getModule(moduleId)
  return module?.variants?.find((v: any) => v.id === variantId)
}

const isSaving = ref(false)
const saveSuccess = ref(false)

const saveConfig = async () => {
  isSaving.value = true
  try {
    const updatedConfig = {
      ...siteConfig.value,
      pages: {
        ...siteConfig.value?.pages,
        [pageSlug]: {
          title: pageSlug.charAt(0).toUpperCase() + pageSlug.slice(1),
          sections: sections.value.map((s, i) => ({ ...s, order: i + 1 }))
        }
      }
    }

    await $fetch('/api/site-config', {
      method: 'PUT',
      body: updatedConfig
    })

    saveSuccess.value = true
    setTimeout(() => saveSuccess.value = false, 3000)
    await refreshConfig()
  } catch (error) {
    console.error('Failed to save:', error)
  } finally {
    isSaving.value = false
  }
}

const toggleSection = (index: number) => {
  sections.value[index].enabled = !sections.value[index].enabled
}

const moveSection = (index: number, direction: 'up' | 'down') => {
  const newIndex = direction === 'up' ? index - 1 : index + 1
  if (newIndex < 0 || newIndex >= sections.value.length) return

  const temp = sections.value[index]
  sections.value[index] = sections.value[newIndex]
  sections.value[newIndex] = temp
}

const showVariantPicker = ref(false)
const selectedSectionIndex = ref<number | null>(null)

const openVariantPicker = (index: number) => {
  selectedSectionIndex.value = index
  showVariantPicker.value = true
}

const selectVariant = (variantId: string) => {
  if (selectedSectionIndex.value !== null) {
    sections.value[selectedSectionIndex.value].variant = variantId
  }
  showVariantPicker.value = false
  selectedSectionIndex.value = null
}

const addSection = (moduleId: string) => {
  const module = getModule(moduleId)
  if (!module || !module.variants?.length) return

  sections.value.push({
    module: moduleId,
    variant: module.variants[0].id,
    enabled: true,
    order: sections.value.length + 1
  })
}

const removeSection = (index: number) => {
  sections.value.splice(index, 1)
}
</script>

<template>
  <div>
    <!-- Header -->
    <div class="flex items-center justify-between mb-8">
      <div>
        <div class="flex items-center gap-3 mb-2">
          <NuxtLink to="/super-admin/pages" class="text-white/50 hover:text-white transition-colors">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
          </NuxtLink>
          <h1 class="text-3xl font-bold text-white">{{ pageSlug.charAt(0).toUpperCase() + pageSlug.slice(1) }} Page</h1>
        </div>
        <p class="text-white/50">Configure sections and variants for this page.</p>
      </div>

      <button
        @click="saveConfig"
        :disabled="isSaving"
        class="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white font-semibold rounded-xl transition-all disabled:opacity-50"
      >
        <svg v-if="saveSuccess" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
        </svg>
        <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
        </svg>
        {{ isSaving ? 'Saving...' : saveSuccess ? 'Saved!' : 'Save Changes' }}
      </button>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <!-- Sections List -->
      <div class="lg:col-span-2 space-y-4">
        <h2 class="text-lg font-semibold text-white mb-4">Page Sections</h2>

        <div v-if="sections.length === 0" class="bg-white/5 border border-white/10 border-dashed rounded-2xl p-8 text-center">
          <p class="text-white/50 mb-4">No sections added yet. Add modules from the sidebar.</p>
        </div>

        <div
          v-for="(section, index) in sections"
          :key="index"
          :class="[
            'bg-white/5 border rounded-2xl p-4 transition-all',
            section.enabled ? 'border-white/10' : 'border-white/5 opacity-50'
          ]"
        >
          <div class="flex items-center gap-4">
            <!-- Order Controls -->
            <div class="flex flex-col gap-1">
              <button
                @click="moveSection(index, 'up')"
                :disabled="index === 0"
                class="p-1 text-white/30 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7" />
                </svg>
              </button>
              <button
                @click="moveSection(index, 'down')"
                :disabled="index === sections.length - 1"
                class="p-1 text-white/30 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>

            <!-- Module Info -->
            <div class="flex-1">
              <div class="flex items-center gap-2 mb-1">
                <span class="text-white font-medium">{{ getModule(section.module)?.name || section.module }}</span>
                <span class="px-2 py-0.5 bg-purple-500/20 text-purple-400 text-xs rounded-full">
                  {{ getVariant(section.module, section.variant)?.name || section.variant }}
                </span>
              </div>
              <p class="text-white/40 text-sm">{{ getVariant(section.module, section.variant)?.description }}</p>
            </div>

            <!-- Actions -->
            <div class="flex items-center gap-2">
              <button
                @click="openVariantPicker(index)"
                class="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-white/70 text-sm rounded-lg transition-colors"
              >
                Change
              </button>
              <button
                @click="toggleSection(index)"
                :class="[
                  'p-2 rounded-lg transition-colors',
                  section.enabled ? 'bg-green-500/20 text-green-400' : 'bg-white/5 text-white/30'
                ]"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path v-if="section.enabled" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path v-if="section.enabled" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                </svg>
              </button>
              <button
                @click="removeSection(index)"
                class="p-2 bg-white/5 hover:bg-red-500/20 text-white/30 hover:text-red-400 rounded-lg transition-colors"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Add Modules Sidebar -->
      <div>
        <h2 class="text-lg font-semibold text-white mb-4">Add Module</h2>
        <div class="space-y-3">
          <button
            v-for="module in availableModules"
            :key="module.id"
            @click="addSection(module.id)"
            class="w-full flex items-center gap-3 p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-purple-500/30 transition-all text-left"
          >
            <div class="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center">
              <svg class="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
            <div class="flex-1">
              <div class="text-white font-medium text-sm">{{ module.name }}</div>
              <div class="text-white/40 text-xs">{{ module.variants?.length || 0 }} variant(s)</div>
            </div>
          </button>
        </div>
      </div>
    </div>

    <!-- Variant Picker Modal -->
    <Teleport to="body">
      <div
        v-if="showVariantPicker && selectedSectionIndex !== null"
        class="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
        @click.self="showVariantPicker = false"
      >
        <div class="bg-[#111111] border border-white/10 rounded-2xl p-6 w-full max-w-lg">
          <div class="flex items-center justify-between mb-6">
            <h3 class="text-xl font-semibold text-white">Select Variant</h3>
            <button @click="showVariantPicker = false" class="text-white/50 hover:text-white">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div class="space-y-3">
            <button
              v-for="variant in getModule(sections[selectedSectionIndex]?.module)?.variants || []"
              :key="variant.id"
              @click="selectVariant(variant.id)"
              :class="[
                'w-full flex items-center gap-4 p-4 rounded-xl border transition-all text-left',
                sections[selectedSectionIndex]?.variant === variant.id
                  ? 'bg-purple-500/20 border-purple-500/50'
                  : 'bg-white/5 border-white/10 hover:border-purple-500/30'
              ]"
            >
              <div class="w-16 h-16 rounded-lg bg-white/10 flex items-center justify-center overflow-hidden">
                <svg class="w-8 h-8 text-white/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div class="flex-1">
                <div class="text-white font-medium">{{ variant.name }}</div>
                <div class="text-white/50 text-sm">{{ variant.description }}</div>
              </div>
              <div v-if="sections[selectedSectionIndex]?.variant === variant.id" class="text-purple-400">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>
