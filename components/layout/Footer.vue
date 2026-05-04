<script setup>
const props = defineProps({
  settings: {
    type: Object,
    default: () => ({})
  }
})

const { copyrightText } = useSiteSettings()

const companyLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Contact', path: '/contact' },
]

const servicesLinks = [
  { name: 'Landscape Design', path: '/services#design' },
  { name: 'Lawn Care', path: '/services#lawn' },
  { name: 'Hardscaping', path: '/services#hardscape' },
  { name: 'Irrigation', path: '/services#irrigation' },
]
</script>

<template>
  <footer class="bg-dark-50 border-t border-white/5">
    <div class="container-custom py-16">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <!-- Brand Column -->
        <div class="lg:col-span-2">
          <NuxtLink to="/" class="flex items-center gap-2 mb-6">
            <div class="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
              <svg class="w-6 h-6 text-dark" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C9.5 2 7.5 4 7.5 6.5c0 1.5.7 2.8 1.8 3.7C6.5 11.3 4.5 14 4.5 17c0 2.8 2.2 5 5 5h5c2.8 0 5-2.2 5-5 0-3-2-5.7-4.8-6.8 1.1-.9 1.8-2.2 1.8-3.7C16.5 4 14.5 2 12 2z"/>
              </svg>
            </div>
            <span class="text-white font-bold text-xl">{{ settings.siteName || 'GreenScape' }}</span>
          </NuxtLink>
          <p class="text-white/50 text-sm mb-6 max-w-xs leading-relaxed">
            {{ settings.siteDescription || 'Professional landscaping services that transform your outdoor space into something beautiful.' }}
          </p>
          <!-- Social Links -->
          <div class="flex gap-3">
            <a
              :href="settings.socialLinks?.facebook || '#'"
              target="_blank"
              rel="noopener noreferrer"
              class="w-9 h-9 bg-white/5 rounded-full flex items-center justify-center text-white/50 hover:bg-accent hover:text-dark transition-colors"
            >
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.77 7.46H14.5v-1.9c0-.9.6-1.1 1-1.1h3V.5h-4.33C10.24.5 9.5 3.44 9.5 5.32v2.15h-3v4h3v12h5v-12h3.85l.42-4z"/>
              </svg>
            </a>
            <a
              :href="settings.socialLinks?.instagram || '#'"
              target="_blank"
              rel="noopener noreferrer"
              class="w-9 h-9 bg-white/5 rounded-full flex items-center justify-center text-white/50 hover:bg-accent hover:text-dark transition-colors"
            >
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            <a
              :href="settings.socialLinks?.twitter || '#'"
              target="_blank"
              rel="noopener noreferrer"
              class="w-9 h-9 bg-white/5 rounded-full flex items-center justify-center text-white/50 hover:bg-accent hover:text-dark transition-colors"
            >
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
              </svg>
            </a>
          </div>
        </div>

        <!-- Company Links -->
        <div>
          <h4 class="text-white font-semibold mb-4">Company</h4>
          <ul class="space-y-3">
            <li v-for="link in companyLinks" :key="link.path">
              <NuxtLink :to="link.path" class="text-white/50 hover:text-accent text-sm transition-colors">
                {{ link.name }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Services Links -->
        <div>
          <h4 class="text-white font-semibold mb-4">Services</h4>
          <ul class="space-y-3">
            <li v-for="link in servicesLinks" :key="link.path">
              <NuxtLink :to="link.path" class="text-white/50 hover:text-accent text-sm transition-colors">
                {{ link.name }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Newsletter -->
        <div>
          <h4 class="text-white font-semibold mb-4">Newsletter</h4>
          <p class="text-white/50 text-sm mb-4">Subscribe for landscaping tips and updates.</p>
          <form class="flex flex-col gap-3" @submit.prevent>
            <input
              type="email"
              placeholder="Your email"
              class="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white text-sm placeholder-white/30 focus:border-accent outline-none"
            />
            <button type="submit" class="btn-primary text-sm py-2">
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </div>

    <!-- Bottom Bar -->
    <div class="border-t border-white/5">
      <div class="container-custom py-6 flex flex-col md:flex-row items-center justify-center gap-4">
        <p class="text-white/40 text-sm">{{ copyrightText }}</p>
      </div>
    </div>
  </footer>
</template>
