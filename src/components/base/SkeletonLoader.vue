<template>
  <div class="skeleton-wrapper">
    <div v-for="n in count" :key="n" class="skeleton-item">
      <div class="skeleton skeleton-image"></div>
      <div class="skeleton skeleton-text"></div>
      <div class="skeleton skeleton-text" style="width: 80%"></div>
      <div class="skeleton skeleton-button"></div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  count: {
    type: Number,
    default: 4,
  },
})
</script>

<style scoped>
.skeleton-wrapper {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 16px;
}

.skeleton-item {
  background: white;
  border-radius: 8px;
  overflow: hidden;
}

.skeleton {
  background: linear-gradient(
    90deg,
    #f0f0f0 25%,
    #e0e0e0 50%,
    #f0f0f0 75%
  );
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
}

.skeleton-image {
  height: 180px;
  margin-bottom: 12px;
}

.skeleton-text {
  height: 12px;
  margin-bottom: 8px;
  border-radius: 4px;
  margin-left: 12px;
  margin-right: 12px;
}

.skeleton-button {
  height: 40px;
  border-radius: 4px;
  margin: 12px;
}

@keyframes loading {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}

@media (max-width: 768px) {
  .skeleton-wrapper {
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  }
}
</style>
