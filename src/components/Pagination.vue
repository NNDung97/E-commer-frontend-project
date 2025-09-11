<template>
  <nav v-if="totalPages > 1" aria-label="User pagination" class="mt-3">
    <ul class="pagination justify-content-center gap-2">
      <li class="page-item" :class="{ disabled: currentPage === 1 }">
        <button
          class="page-link"
          @click="$emit('update:page', currentPage - 1)"
          :disabled="currentPage === 1"
          aria-label="Previous"
        >
          <span aria-hidden="true">«</span>
        </button>
      </li>

      <li
        v-for="pageNum in pagesToShow"
        :key="pageNum"
        class="page-item"
        :class="{ active: pageNum === currentPage }"
      >
        <button
          v-if="typeof pageNum === 'number'"
          class="page-link"
          @click="$emit('update:page', pageNum)"
        >
          {{ pageNum }}
        </button>
        <span v-else class="page-link disabled-dot">...</span>
      </li>

      <li class="page-item" :class="{ disabled: currentPage === totalPages }">
        <button
          class="page-link"
          @click="$emit('update:page', currentPage + 1)"
          :disabled="currentPage === totalPages"
          aria-label="Next"
        >
          <span aria-hidden="true">»</span>
        </button>
      </li>
    </ul>
  </nav>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  currentPage: { type: Number, required: true },
  total: { type: Number, required: true },
  limit: { type: Number, default: 10 }
});

const totalPages = computed(() => Math.ceil(props.total / props.limit));
const maxVisiblePages = 7; // Số lượng nút trang tối đa hiển thị (bao gồm cả '...')

const pagesToShow = computed(() => {
  const current = props.currentPage;
  const total = totalPages.value;

  if (total <= maxVisiblePages) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const startPage = Math.max(2, current - 2);
  const endPage = Math.min(total - 1, current + 2);

  let pages = [];
  pages.push(1); // Luôn hiển thị trang đầu tiên

  if (startPage > 2) {
    pages.push('...');
  }

  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  if (endPage < total - 1) {
    pages.push('...');
  }

  pages.push(total); // Luôn hiển thị trang cuối cùng

  return pages;
});
</script>

<style scoped>
.pagination {
  --bs-pagination-color: #555;
  --bs-pagination-bg: #fff;
  --bs-pagination-border-color: #dee2e6;
  --bs-pagination-hover-color: #0d6efd;
  --bs-pagination-hover-bg: #e9ecef;
  --bs-pagination-hover-border-color: #dee2e6;
  --bs-pagination-active-color: #fff;
  --bs-pagination-active-bg: #0d6efd;
  --bs-pagination-active-border-color: #0d6efd;
  --bs-pagination-disabled-color: #6c757d;
  --bs-pagination-disabled-bg: #fff;
  --bs-pagination-disabled-border-color: #dee2e6;
}

.page-item .page-link {
  border-radius: 8px;
  min-width: 40px;
  text-align: center;
  transition: all 0.2s ease-in-out;
  font-weight: 500;
}

.page-item.active .page-link {
  color: var(--bs-pagination-active-color);
  background-color: var(--bs-pagination-active-bg);
  border-color: var(--bs-pagination-active-border-color);
}

.page-item.disabled .page-link {
  cursor: not-allowed;
}

.disabled-dot {
  color: #6c757d;
  cursor: default;
  background-color: transparent;
  border-color: transparent;
}
</style>