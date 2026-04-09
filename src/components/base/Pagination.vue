<template>
  <div class="pagination-container">
    <nav class="pagination" aria-label="Pagination">
      <!-- Previous Button -->
      <button
        class="page-button prev"
        :disabled="currentPage === 1"
        @click="$emit('page-change', currentPage - 1)"
        aria-label="Previous page"
      >
        ← Previous
      </button>

      <!-- Page Numbers -->
      <div class="page-numbers">
        <button
          v-for="page in pages"
          :key="page"
          :class="['page-number', { active: page === currentPage }]"
          @click="$emit('page-change', page)"
        >
          {{ page }}
        </button>
      </div>

      <!-- Next Button -->
      <button
        class="page-button next"
        :disabled="currentPage === totalPages"
        @click="$emit('page-change', currentPage + 1)"
        aria-label="Next page"
      >
        Next →
      </button>
    </nav>

    <!-- Page Info -->
    <div class="page-info">
      Showing page
      <strong>{{ currentPage }}</strong> of <strong>{{ totalPages }}</strong>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  currentPage: {
    type: Number,
    required: true,
  },
  totalPages: {
    type: Number,
    required: true,
  },
})

defineEmits(['page-change'])

const pages = computed(() => {
  const range = []
  const maxVisible = 5

  let start = Math.max(1, props.currentPage - Math.floor(maxVisible / 2))
  let end = Math.min(props.totalPages, start + maxVisible - 1)

  if (end - start < maxVisible - 1) {
    start = Math.max(1, end - maxVisible + 1)
  }

  for (let i = start; i <= end; i++) {
    range.push(i)
  }

  return range
})
</script>

<style scoped>
.pagination-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  margin: 20px 0;
}

.pagination {
  display: flex;
  align-items: center;
  gap: 8px;
}

.page-button,
.page-number {
  padding: 8px 12px;
  border: 1px solid #ddd;
  background: white;
  color: #333;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.2s;
}

.page-button:hover:not(:disabled),
.page-number:hover:not(.active) {
  border-color: #3498db;
  color: #3498db;
}

.page-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.page-number.active {
  background: #3498db;
  color: white;
  border-color: #3498db;
}

.page-info {
  font-size: 13px;
  color: #666;
}

strong {
  font-weight: 600;
  color: #333;
}
</style>
