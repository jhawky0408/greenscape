<script setup>
definePageMeta({
  layout: 'admin'
})

const { data: submissions, refresh } = await useFetch('/api/admin/submissions', {
  default: () => []
})

const selectedSubmission = ref(null)

const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const openSubmission = (submission) => {
  selectedSubmission.value = submission
}

const closeModal = () => {
  selectedSubmission.value = null
}

const deleteSubmission = async (id) => {
  if (!confirm('Are you sure you want to delete this submission?')) return

  try {
    await $fetch(`/api/admin/submissions/${id}`, {
      method: 'DELETE'
    })
    await refresh()
    if (selectedSubmission.value?.id === id) {
      selectedSubmission.value = null
    }
  } catch (error) {
    alert('Failed to delete submission')
  }
}
</script>

<template>
  <div>
    <div class="flex items-center justify-between mb-8">
      <div>
        <h1 class="text-2xl font-display font-semibold text-gray-900">Contact Submissions</h1>
        <p class="text-gray-500 mt-1">View and manage form submissions</p>
      </div>
      <button
        @click="refresh"
        class="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
        Refresh
      </button>
    </div>

    <!-- Submissions Table -->
    <div class="bg-white rounded-lg shadow overflow-hidden">
      <div v-if="submissions.length === 0" class="p-12 text-center">
        <svg class="w-12 h-12 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
        </svg>
        <p class="text-gray-500">No submissions yet</p>
        <p class="text-gray-400 text-sm mt-1">Contact form submissions will appear here</p>
      </div>

      <table v-else class="w-full">
        <thead class="bg-gray-50 border-b border-gray-200">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Service</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
            <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-200">
          <tr
            v-for="submission in submissions"
            :key="submission.id"
            class="hover:bg-gray-50 cursor-pointer"
            @click="openSubmission(submission)"
          >
            <td class="px-6 py-4 whitespace-nowrap">
              <div class="font-medium text-gray-900">{{ submission.name }}</div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-gray-500">{{ submission.email }}</td>
            <td class="px-6 py-4 whitespace-nowrap text-gray-500">{{ submission.service || '-' }}</td>
            <td class="px-6 py-4 whitespace-nowrap text-gray-500 text-sm">{{ formatDate(submission.createdAt) }}</td>
            <td class="px-6 py-4 whitespace-nowrap text-right">
              <button
                @click.stop="deleteSubmission(submission.id)"
                class="text-red-600 hover:text-red-700 text-sm font-medium"
              >
                Delete
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Detail Modal -->
    <Teleport to="body">
      <div
        v-if="selectedSubmission"
        class="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
        @click.self="closeModal"
      >
        <div class="bg-white rounded-lg shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
          <div class="p-6 border-b border-gray-200 flex items-center justify-between">
            <h2 class="text-lg font-semibold text-gray-900">Submission Details</h2>
            <button @click="closeModal" class="text-gray-400 hover:text-gray-600">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div class="p-6 space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-500 mb-1">Name</label>
              <p class="text-gray-900">{{ selectedSubmission.name }}</p>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-500 mb-1">Email</label>
              <a :href="`mailto:${selectedSubmission.email}`" class="text-zinc-600 hover:text-zinc-800">
                {{ selectedSubmission.email }}
              </a>
            </div>
            <div v-if="selectedSubmission.phone">
              <label class="block text-sm font-medium text-gray-500 mb-1">Phone</label>
              <a :href="`tel:${selectedSubmission.phone}`" class="text-zinc-600 hover:text-zinc-800">
                {{ selectedSubmission.phone }}
              </a>
            </div>
            <div v-if="selectedSubmission.service">
              <label class="block text-sm font-medium text-gray-500 mb-1">Service Interested In</label>
              <p class="text-gray-900">{{ selectedSubmission.service }}</p>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-500 mb-1">Message</label>
              <p class="text-gray-900 whitespace-pre-wrap">{{ selectedSubmission.message }}</p>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-500 mb-1">Submitted</label>
              <p class="text-gray-900">{{ formatDate(selectedSubmission.createdAt) }}</p>
            </div>
          </div>
          <div class="p-6 border-t border-gray-200 flex justify-end gap-3">
            <button
              @click="deleteSubmission(selectedSubmission.id)"
              class="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              Delete
            </button>
            <a
              :href="`mailto:${selectedSubmission.email}`"
              class="px-4 py-2 bg-zinc-800 text-white rounded-lg hover:bg-zinc-900 transition-colors"
            >
              Reply via Email
            </a>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>
