<template>
  <div class="slider-container position-relative">
    <swiper
    :modules="modules"
      :slides-per-view="3"
      :centered-slides="true"
      :loop="true"
      :autoplay="{ delay: 3000, disableOnInteraction: false }"
      :on-slide-change="onSlideChange"
      :navigation="{
                        nextEl: '.swiper-button-next-custom',
                        prevEl: '.swiper-button-prev-custom'
                    }"
      class="my-swiper"
    >
      <swiper-slide
        v-for="(img, index) in images"
        :key="index"
        :class="{ active: index === activeIndex }"
      >
        <img :src="img" />
      </swiper-slide>
    </swiper>
    <button class="swiper-button-prev-custom"><i class="fa-solid fa-chevron-left"></i></button>
    <button class="swiper-button-next-custom"><i class="fa-solid fa-chevron-right"></i></button>
  </div>
</template>

<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Navigation, Autoplay } from 'swiper/modules'
import 'swiper/css/navigation'
import 'swiper/css'
import { ref, computed } from 'vue'

const activeIndex = ref(0)
const modules = [Navigation, Autoplay]

const image = [
  '/slide/slide1.jpg',
  '/slide/slide2.jpg',
  '/slide/slide3.jpg',
  '/slide/slide4.jpg'
]

// Tạo ảnh clone đầu/cuối để hỗ trợ loop
const images = computed(() => [
  image[image.length - 1],
  ...image,
  image[0]
])

function onSlideChange(swiper) {
  activeIndex.value = swiper.realIndex
}
</script>

<style scoped>
.slider-container {
  width: 100vw;
  /* max-width: 1800px; */
  margin: 0 auto;
  overflow: hidden;
}

.my-swiper {
  padding: 150px 0;
}

.swiper-slide {
  transition: all 1s ease;
  opacity: 0.5;
  transform: scale(0.9);
  display: flex;
  justify-content: center;
}

.swiper-slide img {
  width: 90vw;
  height: 50vh;
  max-width: 900px;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    object-fit: fill;
}


.swiper-slide-active,
.swiper-slide-active img {
  opacity: 1 !important;
  transform: scale(1.2);
  z-index: 10;
} 
 .swiper-button-prev-custom,
.swiper-button-next-custom {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 10;
  background: transparent;
  /* background-color: white; */
  /* border: 1px solid #ccc; */
  width: 32px;
  height: 32px;
  padding: 30px;
  border-radius: 50%;
  font-size: 24px;
  color: #777777;
  cursor: pointer;
  transition: all 0.3s;
  border: none;
  /* box-shadow: 0 0 5px rgba(0, 0, 0, 0.1); */
}

.swiper-button-prev-custom i,
.swiper-button-next-custom i {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  line-height: 1;
}

.swiper-button-prev-custom:hover,
.swiper-button-next-custom:hover {
  /* background-color: #f2f2f2; */
  color: black;
  font-size: 30px;
}

.swiper-button-prev-custom {
  /* left: -25px; */
   left: 50%;
  transform: translate(-600px, -50%);
}

.swiper-button-next-custom {
  /* right: -25px; */
  right: 50%;
  transform: translate(600px, -50%);
}
</style>
