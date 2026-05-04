<script setup>
const { settings } = useSiteSettings()
</script>

<template>
  <div class="min-h-screen flex flex-col bg-dark">
    <LayoutHeader :settings="settings" />
    <main class="flex-1">
      <slot />
    </main>
    <LayoutFooter :settings="settings" />
  </div>
</template>
