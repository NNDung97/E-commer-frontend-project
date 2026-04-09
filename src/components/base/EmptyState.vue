<template>
  <div class="empty-state">
    <div class="empty-icon">
      <!-- Can use different icons based on type -->
      <svg v-if="type === 'no-products'" width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
      </svg>
      <svg v-else-if="type === 'no-orders'" width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <svg v-else width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" />
      </svg>
    </div>
    <h3 class="empty-title">{{ title }}</h3>
    <p class="empty-description">{{ description }}</p>
    <button v-if="actionText" @click="$emit('action')" class="btn-action">
      {{ actionText }}
    </button>
  </div>
</template>

<script setup>
defineProps({
  type: {
    type: String,
    default: 'default',
    validator: (val) => ['no-products', 'no-orders', 'default'].includes(val),
  },
  title: {
    type: String,
    default: 'No items found',
  },
  description: {
    type: String,
    default: 'Try adjusting your filters or search terms.',
  },
  actionText: {
    type: String,
    default: null,
  },
})

defineEmits(['action'])
</script>

<style scoped>
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  text-align: center;
  background: #f9f9f9;
  border-radius: 8px;
  border: 1px dashed #ddd;
}

.empty-icon {
  margin-bottom: 20px;
  color: #ccc;
}

.empty-icon svg {
  stroke-width: 1.5;
}

.empty-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0 0 8px 0;
}

.empty-description {
  font-size: 14px;
  color: #999;
  margin: 0 0 20px 0;
  max-width: 300px;
}

.btn-action {
  padding: 8px 20px;
  background: #3498db;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s;
}

.btn-action:hover {
  background: #2980b9;
}
</style>
