interface SectionConfig {
  module: string
  variant: string
  enabled: boolean
  order: number
}

interface PageConfig {
  title: string
  sections: SectionConfig[]
}

interface SiteConfig {
  pages: Record<string, PageConfig>
}

interface ModuleVariant {
  id: string
  name: string
  description: string
  component: string
  preview: string
}

interface Module {
  name: string
  description: string
  variants: ModuleVariant[]
}

interface ModuleRegistry {
  modules: Record<string, Module>
}

export const useSiteConfig = () => {
  const { data: siteConfig } = useFetch<SiteConfig>('/api/site-config', {
    key: 'site-config',
    default: () => ({ pages: {} })
  })

  const { data: moduleRegistry } = useFetch<ModuleRegistry>('/api/module-registry', {
    key: 'module-registry',
    default: () => ({ modules: {} })
  })

  const getPageConfig = (pageSlug: string) => {
    return computed(() => siteConfig.value?.pages?.[pageSlug])
  }

  const getEnabledSections = (pageSlug: string) => {
    return computed(() => {
      const page = siteConfig.value?.pages?.[pageSlug]
      if (!page?.sections) return []

      return page.sections
        .filter(s => s.enabled)
        .sort((a, b) => a.order - b.order)
    })
  }

  const getVariantComponent = (moduleId: string, variantId: string): string | null => {
    const module = moduleRegistry.value?.modules?.[moduleId]
    if (!module) return null

    const variant = module.variants.find(v => v.id === variantId)
    return variant?.component || null
  }

  const resolveSection = (section: SectionConfig) => {
    return getVariantComponent(section.module, section.variant)
  }

  return {
    siteConfig,
    moduleRegistry,
    getPageConfig,
    getEnabledSections,
    getVariantComponent,
    resolveSection
  }
}
