<template>
  <div class="slider-container">
    <swiper
      v-if="slides.length"
      :modules="modules"
      :slides-per-view="1"
      :loop="true"
      :effect="'fade'"
      :fadeEffect="{ crossFade: true }"
      :autoplay="autoplayConfig"
      :navigation="{
        nextEl: '.slider-nav-next',
        prevEl: '.slider-nav-prev'
      }"
      :pagination="{
        el: '.slider-pagination',
        clickable: true
      }"
      @slideChange="onSlideChange"
      class="slider-swiper"
    >
      <swiper-slide
        v-for="(slide, index) in slides"
        :key="slide.id || index"
        class="slider-slide"
        @click="handleClick(slide)"
      >
        <!-- Image -->
        <img
          :src="getFullImageUrl(slide.link_url)"
          class="slide-image"
          loading="lazy"
        />

        <!-- Overlay -->
        <div class="slide-overlay"></div>

        <!-- Content -->
        <div class="slide-content">
          <div class="content-inner">
            <h2 class="slide-title">
              {{ slide.title || '🔥 Deal Hot Hôm Nay' }}
            </h2>

            <p class="slide-description">
              {{ slide.description || 'Giảm giá cực sốc - Số lượng có hạn' }}
            </p>

            <button class="slide-cta-button">
              {{ slide.cta_text || 'Mua ngay' }}
            </button>
          </div>
        </div>
      </swiper-slide>
    </swiper>

    <!-- Empty -->
    <div v-else class="slider-empty">
      No slides available
    </div>

    <!-- Navigation -->
    <button class="slider-nav-prev" aria-label="Previous slide">
      <i class="fas fa-chevron-left"></i>
    </button>
    <button class="slider-nav-next" aria-label="Next slide">
      <i class="fas fa-chevron-right"></i>
    </button>

    <!-- Pagination -->
    <div class="slider-pagination"></div>
  </div>
</template>

<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/effect-fade'

import { ref, onMounted, computed } from 'vue'
import { useSlide } from '../store/slide'
import { getFullImageUrl } from '../utils'

const modules = [Navigation, Pagination, Autoplay, EffectFade]

const slides = ref([])
const slideStore = useSlide()
const activeIndex = ref(0)

const autoplayConfig = computed(() => ({
  delay: 4000,
  disableOnInteraction: false,
  pauseOnMouseEnter: true
}))

onMounted(async () => {
  try {
    const res = await slideStore.getAllSlide()
    slides.value = Array.isArray(res) ? res : []
  } catch (e) {
    slides.value = []
    console.error(e)
  }
})

function onSlideChange(swiper) {
  activeIndex.value = swiper.realIndex
}

function handleClick(slide) {
  if (slide.link) {
    window.location.href = slide.link
  }
}
</script>

<style scoped>
.slider-container {
  width: 100%;
  max-width: 1400px;
  margin: auto;
  position: relative;
  border-radius: 12px;
  overflow: hidden;
}

/* Swiper */
.slider-swiper {
  width: 100%;
  height: 480px;
}

/* Slide */
.slider-slide {
  position: relative;
  width: 100%;
  height: 100%;
  cursor: pointer;
}

/* Image */
.slide-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}

.slider-slide:hover .slide-image {
  transform: scale(1.05);
}

/* Overlay */
.slide-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to right,
    rgba(0, 0, 0, 0.6),
    rgba(0, 0, 0, 0.2)
  );
}

/* Content */
.slide-content {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  padding: 40px;
}

.content-inner {
  color: white;
  max-width: 500px;
  animation: fadeUp 0.8s ease;
}

.slide-title {
  font-size: 36px;
  font-weight: 700;
  margin-bottom: 12px;
}

.slide-description {
  font-size: 16px;
  margin-bottom: 20px;
  opacity: 0.9;
}

.slide-cta-button {
  background: #ff4d4f;
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  color: white;
  font-weight: 600;
  cursor: pointer;
  transition: 0.3s;
}

.slide-cta-button:hover {
  background: #ff7875;
  transform: translateY(-2px);
}

/* Navigation */
.slider-nav-prev,
.slider-nav-next {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 10;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.85);
  border: 2px solid rgba(255, 255, 255, 0.3);
  cursor: pointer;
  opacity: 0;
  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  color: #333;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
}

.slider-nav-prev i,
.slider-nav-next i {
  font-size: 18px;
}

.slider-nav-prev { left: 20px; }
.slider-nav-next { right: 20px; }

.slider-container:hover .slider-nav-prev,
.slider-container:hover .slider-nav-next {
  opacity: 1;
}

.slider-nav-prev:hover,
.slider-nav-next:hover {
  background: rgba(255, 255, 255, 1);
  transform: translateY(-50%) scale(1.1);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
  border-color: rgba(255, 255, 255, 0.6);
  color: #ff4d4f;
}

.slider-nav-prev:active,
.slider-nav-next:active {
  transform: translateY(-50%) scale(0.95);
}

/* Pagination */
:deep(.slider-pagination) {
  position: absolute;
  bottom: 16px;
  left: 50%;
  transform: translateX(-50%);
}

:deep(.swiper-pagination-bullet) {
  background: rgba(255,255,255,0.6);
}

:deep(.swiper-pagination-bullet-active) {
  background: white;
}

/* Animation */
@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.slider-empty {
  height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Mobile */
@media (max-width: 768px) {
  .slider-swiper {
    height: 260px;
  }

  .slide-title {
    font-size: 20px;
  }

  .slide-description {
    font-size: 13px;
  }

  .slide-cta-button {
    padding: 8px 16px;
    font-size: 12px;
  }

  .slide-content {
    justify-content: center;
    text-align: center;
  }
}
</style>