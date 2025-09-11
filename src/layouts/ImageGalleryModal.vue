<template>
  <transition name="modal-fade">
    <div class="gallery-modal-overlay" v-if="show" @click.self="$emit('close')">
      <div class="gallery-modal-content">
        <button @click="$emit('close')" class="btn-close-gallery">&times;</button>
        
        <div class="gallery-image-grid">
          <div 
            v-for="(image, index) in paginatedImages" 
            :key="index"
            class="gallery-image-item"
            @click="showFullImage(image)"
          >
            <img :src="image" alt="Product Image" />
          </div>
        </div>

        <Pagination
          :currentPage="page"
          :total="images.length"
          :limit="limit"
          @update:page="p => page = p"
          class="mt-3"
        />

      </div>
    </div>
  </transition>

  <div v-if="showFullscreenImage" class="fullscreen-overlay" @click="showFullscreenImage = false">
    <img :src="fullscreenImageUrl" class="fullscreen-image" />
  </div>
</template>

<script setup>
import { ref, watch, computed } from 'vue';
import Pagination from '../components/Pagination.vue';

const props = defineProps({
  show: Boolean,
  images: {
    type: Array,
    default: () => [],
  },
});

const emit = defineEmits(['close']);

const page = ref(1);
const limit = ref(6); // Hiển thị 6 ảnh mỗi trang như yêu cầu

const showFullscreenImage = ref(false);
const fullscreenImageUrl = ref('');

// Computed property để lấy ảnh cho trang hiện tại
const paginatedImages = computed(() => {
  const start = (page.value - 1) * limit.value;
  const end = start + limit.value;
  return props.images.slice(start, end);
});

// Hàm mở ảnh ở chế độ full-screen
const showFullImage = (url) => {
  fullscreenImageUrl.value = url;
  showFullscreenImage.value = true;
};

// Reset page về 1 khi modal được mở
watch(() => props.show, (newVal) => {
  if (newVal) {
    page.value = 1;
  }
});
</script>

<style scoped>
/* Modal Overlay */
.gallery-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1050;
  padding: 20px;
}

.gallery-modal-content {
  background-color: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
  max-width: 900px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
}

.btn-close-gallery {
  position: absolute;
  padding: 0;
  top: 5px;
  right: 15px;
  background: none;
  border: none;
  font-size: 2rem;
  cursor: pointer;
  color: #6c757d;
  transition: color 0.2s;
}

.btn-close-gallery:hover {
  color: #333;
}

.gallery-image-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
  margin-bottom: 20px;
  padding: 20px 0;
}

.gallery-image-item {
  position: relative;
  width: 100%;
  padding-top: 100%; /* Tạo tỉ lệ 1:1 cho ảnh */
  overflow: hidden;
  border-radius: 8px;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
  border: 1px solid #eee;
}

.gallery-image-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.gallery-image-item img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Fullscreen Overlay */
.fullscreen-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.9);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2000;
  cursor: zoom-out;
}

.fullscreen-image {
  max-width: 95%;
  max-height: 95%;
  object-fit: contain;
}

/* CSS cho pagination - có thể bạn đã có */
/* Pagination.vue sẽ tự có style của nó */
</style>