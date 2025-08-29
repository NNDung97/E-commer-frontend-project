<template>
  <nav aria-label="User pagination" class="mt-3">
    <ul class="pagination justify-content-center gap-2">

      <!-- Nút Prev -->
      <li class="page-item" :class="{ disabled: currentPage === 1 }">
        <button
          class="page-link"
          @click="currentPage > 1 && $emit('update:page', currentPage - 1)"
          :disabled="currentPage === 1"
        >
          «
        </button>
      </li>

      <!-- Các số trang -->
      <li
        v-for="pageNum in pagesToShow"
        :key="pageNum"
        class="page-item"
        :class="{ active: pageNum === currentPage, disabled: pageNum === '...' }"
      >
        <button
          class="page-link"
          @click="pageNum !== '...' && $emit('update:page', pageNum)"
          :disabled="pageNum === '...'"
        >
          {{ pageNum }}
        </button>
      </li>

      <!-- Nút Next -->
      <li class="page-item" :class="{ disabled: currentPage === totalPages }">
        <button
          class="page-link"
          @click="currentPage < totalPages && $emit('update:page', currentPage + 1)"
          :disabled="currentPage === totalPages"
        >
          »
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

const pagesToShow = computed(() => {
  const total = totalPages.value;
  const current = props.currentPage;

  if (total <= 10) {
    return Array.from({ length: total }, (_, i) => i + 1);
  } else {
    if (current <= 5) {
      return [1, 2, 3, 4, 5, 6, "...", total];
    } else if (current >= total - 4) {
      return [1, "...", total - 5, total - 4, total - 3, total - 2, total - 1, total];
    } else {
      return [1, "...", current - 1, current, current + 1, "...", total];
    }
  }
});
</script>
