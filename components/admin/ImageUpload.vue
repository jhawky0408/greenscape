<script setup>
const props = defineProps({
  modelValue: String,
  label: String,
  hint: String
})

const emit = defineEmits(['update:modelValue'])

const isUploading = ref(false)
const isDragging = ref(false)
const error = ref('')

const fileInput = ref(null)

const handleFileSelect = (event) => {
  const file = event.target.files?.[0]
  if (file) {
    uploadFile(file)
  }
}

const handleDrop = (event) => {
  event.preventDefault()
  isDragging.value = false
  const file = event.dataTransfer?.files?.[0]
  if (file) {
    uploadFile(file)
  }
}

const handleDragOver = (event) => {
  event.preventDefault()
  isDragging.value = true
}

const handleDragLeave = () => {
  isDragging.value = false
}

const uploadFile = async (file) => {
  // Validate file type
  if (!file.type.startsWith('image/')) {
    error.value = 'Please select an image file'
    return
  }

  // Validate file size (max 15MB)
  if (file.size > 15 * 1024 * 1024) {
    error.value = 'Image must be less than 15MB'
    return
  }

  error.value = ''
  isUploading.value = true

  try {
    const formData = new FormData()
    formData.append('file', file)

    const response = await $fetch('/api/upload', {
      method: 'POST',
      body: formData
    })

    if (response.url) {
      emit('update:modelValue', response.url)
    }
  } catch (err) {
    error.value = 'Upload failed. Please try again.'
    console.error('Upload error:', err)
  } finally {
    isUploading.value = false
  }
}

const triggerFileSelect = () => {
  fileInput.value?.click()
}

const clearImage = () => {
  emit('update:modelValue', '')
}
</script>

<template>
  <div>
    <label v-if="label" class="block text-sm font-medium text-gray-700 mb-2">
      {{ label }}
    </label>

    <!-- Image Preview -->
    <div v-if="modelValue" class="mb-3">
      <div class="relative inline-block">
        <img
          :src="modelValue"
          alt="Preview"
          class="h-32 w-auto rounded-lg border border-gray-200 object-cover"
        />
        <button
          type="button"
          @click="clearImage"
          class="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Upload Area -->
    <div
      @click="triggerFileSelect"
      @drop="handleDrop"
      @dragover="handleDragOver"
      @dragleave="handleDragLeave"
      :class="[
        'border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors',
        isDragging ? 'border-zinc-500 bg-zinc-50' : 'border-gray-300 hover:border-gray-400',
        isUploading ? 'opacity-50 pointer-events-none' : ''
      ]"
    >
      <input
        ref="fileInput"
        type="file"
        accept="image/*"
        class="hidden"
        @change="handleFileSelect"
      />

      <div v-if="isUploading" class="flex flex-col items-center">
        <svg class="w-8 h-8 text-gray-400 animate-spin" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p class="mt-2 text-sm text-gray-500">Uploading...</p>
      </div>

      <div v-else class="flex flex-col items-center">
        <svg class="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <p class="mt-2 text-sm text-gray-600">
          <span class="font-medium text-zinc-600">Click to upload</span> or drag and drop
        </p>
        <p class="mt-1 text-xs text-gray-500">PNG, JPG, GIF up to 15MB</p>
      </div>
    </div>

    <!-- Error Message -->
    <p v-if="error" class="mt-2 text-sm text-red-600">{{ error }}</p>

    <!-- Hint -->
    <p v-if="hint && !error" class="mt-1 text-xs text-gray-500">{{ hint }}</p>

    <!-- URL Input Fallback -->
    <div class="mt-3">
      <div class="flex items-center gap-2 text-xs text-gray-500 mb-1">
        <span class="flex-1 border-t border-gray-200"></span>
        <span>or enter URL</span>
        <span class="flex-1 border-t border-gray-200"></span>
      </div>
      <input
        type="url"
        :value="modelValue"
        @input="emit('update:modelValue', $event.target.value)"
        placeholder="https://..."
        class="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-zinc-500/20 focus:border-zinc-500 outline-none transition-colors"
      />
    </div>
  </div>
</template>
