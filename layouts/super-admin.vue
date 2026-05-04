<script setup>
definePageMeta({
  middleware: 'super-admin'
})
</script>

<template>
  <div class="min-h-screen bg-[#0a0a0a]">
    <div class="flex">
      <!-- Sidebar -->
      <SuperAdminSidebar />

      <!-- Main Content -->
      <main class="flex-1 ml-64">
        <div class="p-8">
          <slot />
        </div>
      </main>
    </div>
  </div>
</template>
