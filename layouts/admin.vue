<template>
  <div class="min-h-screen bg-gray-100">
    <AdminSidebar />
    <div class="lg:pl-64">
      <main class="py-8 px-4 sm:px-6 lg:px-8">
        <slot />
      </main>
    </div>
  </div>
</template>
