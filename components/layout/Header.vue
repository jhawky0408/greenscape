<script setup>
const props = defineProps({
  settings: {
    type: Object,
    default: () => ({})
  }
})

const isMenuOpen = ref(false)

const navLinks = [
  { name: 'Home', path: '/', active: true },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Contact', path: '/contact' },
]

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}
</script>

<template>
  <header class="fixed top-0 left-0 right-0 z-50 bg-dark/95 backdrop-blur-sm">
    <div class="container-custom">
      <nav class="flex items-center justify-between h-20">
        <!-- Logo -->
        <NuxtLink to="/" class="flex items-center gap-2">
          <div class="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
            <svg class="w-6 h-6 text-dark" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C9.5 2 7.5 4 7.5 6.5c0 1.5.7 2.8 1.8 3.7C6.5 11.3 4.5 14 4.5 17c0 2.8 2.2 5 5 5h5c2.8 0 5-2.2 5-5 0-3-2-5.7-4.8-6.8 1.1-.9 1.8-2.2 1.8-3.7C16.5 4 14.5 2 12 2z"/>
            </svg>
          </div>
          <span class="text-white font-bold text-xl">
            {{ settings.siteName || 'Flavor' }}
          </span>
        </NuxtLink>

        <!-- Desktop Navigation -->
        <div class="hidden lg:flex items-center gap-8">
          <NuxtLink
            v-for="link in navLinks"
            :key="link.path"
            :to="link.path"
            class="text-sm font-medium transition-colors"
            :class="link.active ? 'text-accent' : 'text-white/70 hover:text-white'"
          >
            {{ link.name }}
          </NuxtLink>
        </div>

        <!-- CTA Button -->
        <div class="hidden lg:block">
          <NuxtLink to="/contact" class="btn-primary">
            Contact Us
          </NuxtLink>
        </div>

        <!-- Mobile Menu Button -->
        <button
          @click="toggleMenu"
          class="lg:hidden p-2 text-white"
        >
          <svg v-if="!isMenuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </nav>

      <!-- Mobile Menu -->
      <Transition
        enter-active-class="transition-all duration-300 ease-out"
        enter-from-class="opacity-0 -translate-y-4"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition-all duration-200 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-4"
      >
        <div v-if="isMenuOpen" class="lg:hidden absolute top-full left-0 right-0 bg-dark-50 border-t border-white/10 py-6">
          <div class="container-custom flex flex-col gap-4">
            <NuxtLink
              v-for="link in navLinks"
              :key="link.path"
              :to="link.path"
              class="text-white/70 hover:text-accent text-sm font-medium py-2 transition-colors"
              @click="isMenuOpen = false"
            >
              {{ link.name }}
            </NuxtLink>
            <NuxtLink to="/contact" class="btn-primary text-center mt-2" @click="isMenuOpen = false">
              Contact Us
            </NuxtLink>
          </div>
        </div>
      </Transition>
    </div>
  </header>
</template>
