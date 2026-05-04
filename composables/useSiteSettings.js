export const useSiteSettings = () => {
  const defaultSettings = {
    siteName: 'GreenScape',
    siteTagline: 'Professional Landscaping Services',
    siteDescription: 'Transform your outdoor space with expert landscaping, lawn care, and garden design services.',
    logo: null,
    contactEmail: 'info@greenscape.com',
    contactPhone: '(555) 123-4567',
    address: '123 Garden Way, Portland, OR 97201',
    businessHours: 'Mon-Fri: 7am-6pm, Sat: 8am-4pm',
    socialLinks: {
      facebook: 'https://facebook.com',
      instagram: 'https://instagram.com',
      twitter: 'https://twitter.com',
    }
  }

  const { data, refresh } = useFetch('/api/site-settings', {
    key: 'site-settings',
    default: () => defaultSettings,
    getCachedData: (key) => {
      const nuxtApp = useNuxtApp()
      return nuxtApp.payload.data[key] || nuxtApp.static.data[key]
    }
  })

  const settings = computed(() => data.value || defaultSettings)

  const copyrightText = computed(() => {
    const currentYear = new Date().getFullYear()
    return `© ${currentYear} ${settings.value.siteName}. All rights reserved.`
  })

  return {
    settings,
    copyrightText,
    refreshSettings: refresh
  }
}
