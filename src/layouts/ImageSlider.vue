<template>
  <div class="slider">
    <div class="slider-container" :style="sliderStyle">
      <div
        v-for="(image, index) in images"
        :key="index"
        class="slide"
      >
        <img :src="image" alt="slide" />
      </div>
    </div>

    <!-- Controls + Dots -->
    <div class="slider-controls-with-dots">
      <button @click="prevSlide" class="arrow"><i class="fas fa-chevron-left"></i></button>

      <div class="slider-dots">
        <span
          v-for="(dot, index) in rawImages"
          :key="index"
          :class="{ active: index + 1 === currentIndex }"
          @click="goToSlide(index)"
        ></span>
      </div>

      <button @click="nextSlide" class="arrow"><i class="fas fa-chevron-right"></i></button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import slide1 from '/slide/slide1.jpg';
import slide2 from '/slide/slide2.jpg';
import slide3 from '/slide/slide3.jpg';

const rawImages = [
  slide1,
  slide2,
  slide3
]

// Tạo ảnh clone đầu/cuối để hỗ trợ loop
const images = computed(() => [
  rawImages[rawImages.length - 1],
  ...rawImages,
  rawImages[0]
])

const currentIndex = ref(1)
const transitioning = ref(true)

const sliderStyle = computed(() => ({
  transform: `translateX(-${currentIndex.value * 100}%)`,
  transition: transitioning.value ? 'transform 0.5s ease-in-out' : 'none'
}))

// Chuyển tiếp
const nextSlide = async () => {
  transitioning.value = true
  currentIndex.value++

  if (currentIndex.value === images.value.length - 1) {
    await wait(500)
    transitioning.value = false
    currentIndex.value = 1
  }
}

const prevSlide = async () => {
  transitioning.value = true
  currentIndex.value--

  if (currentIndex.value === 0) {
    await wait(500)
    transitioning.value = false
    currentIndex.value = rawImages.length
  }
}

const goToSlide = (index) => {
  transitioning.value = true
  currentIndex.value = index + 1
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

// Auto slide
let interval = null
onMounted(() => {
  interval = setInterval(nextSlide, 4000)
})
onUnmounted(() => {
  clearInterval(interval)
})
</script>

<style scoped>
.slider {
  position: relative;
  max-width: 60%;
  width: 100%;
  height: 50vh;
  margin: 25px auto;
  overflow: hidden;
  border-radius: 12px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
}

.slider-container {
  display: flex;
  width: 100%;
  height: 100%;
}

.slide {
  min-width: 100%;
  width: 100%;
  height: 100%;
  overflow: hidden;
  user-select: none;
}
.slide img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: fill;
}

/* Controls + dots chung */
.slider-controls-with-dots {
  position: absolute;
  bottom: 15px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 16px;
  background: rgba(0, 0, 0, 0.2);
  padding: 2px 10px;
  border-radius: 10px;
}

/* Nút mũi tên */
.arrow {
  background: transparent;
  border: none;
  color: white;
  font-size: 18px;
  cursor: pointer;
}

/* Dot */
.slider-dots {
  display: flex;
  gap: 8px;
}
.slider-dots span {
  width: 10px;
  height: 10px;
  background: #ccc;
  border-radius: 50%;
  cursor: pointer;
  /* transition: background 0.3s; */
}
.slider-dots span.active {
  background: #fff;
}
</style>
