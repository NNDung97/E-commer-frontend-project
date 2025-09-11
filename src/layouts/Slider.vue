<template>
  <div class="slider-container position-relative">
    <div class="swiper-button-prev-custom">
      <i class="fa-solid fa-chevron-left"></i>
    </div>
    <div class="swiper-button-next-custom">
      <i class="fa-solid fa-chevron-right"></i>
    </div>

    <swiper v-if="slidelist.length > 0"
      :modules="modules"
      :slides-per-view="2"
      :centered-slides="true"
      :loop="true"
      :spaceBetween="20"
      :autoplay="{ delay: 3000, disableOnInteraction: false }"
      :navigation="{
        nextEl: '.swiper-button-next-custom',
        prevEl: '.swiper-button-prev-custom'
      }"
      @slideChange="onSlideChange"
      class="my-swiper"
      :breakpoints="{
        0: {
          slidesPerView: 1,
          spaceBetween: 10,
        },
        768: {
          slidesPerView: 2,
          spaceBetween: 20,
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 30,
        }
      }"
    >
      <swiper-slide
        v-for="(img, index) in images"
        :key="index"
        :class="{ active: index === activeIndex }"
      >
        <img :src="getFullImageUrl(img)" class="w-full rounded-xl" />
      </swiper-slide>
    </swiper>
  </div>
</template>

<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Navigation, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import { ref, computed, onMounted } from 'vue'
import { useSlide } from '../store/slide'
import { getFullImageUrl } from '../utils/index'

const modules = [Navigation, Autoplay]

const activeIndex = ref(0)

const slides = useSlide()
const slidelist = ref([])
const slidecheck = []
const image = ref([])

onMounted(async () => {
    const result = await slides.getAllSlide();
    
    if (Array.isArray(result)) {
      slidelist.value = result
      slidelist.value.forEach(slide => {
        image.value.push(slide.link_url)
      })
    } else {
      slidelist.value = []
    }
});

const images = computed(() => {
  if (image.value.length < 2) return [...image.value]
  return [
    image.value[image.value.length - 2],
    ...image.value
  ]
})

onMounted(() => {
  setTimeout(() => {
    const swipers = document.querySelectorAll('.swiper')
    swipers.forEach((swiper) => {
      swiper.swiper?.update?.()
    })
  }, 100)
})

function onSlideChange(swiper) {
  activeIndex.value = swiper.realIndex
}
</script>

<style scoped>
.slider-container {
  width: 80vw;
  max-width: 2000px;
  margin: 0 auto;
  overflow: hidden;
  position: relative;
}

.my-swiper {
    padding: 100px 0; 
  overflow: visible;
}

.swiper-slide {
  transition: all 1s ease;
  opacity: 0.5;
  transform: scale(0.9);
  display: flex;
  justify-content: center;
}

.swiper-slide img {
  width: 50vw;
  height: 350px;
  max-width: 900px;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  object-fit: fill;
  margin: 0 20px;
}

.swiper-slide-active,
.swiper-slide-active img {
  opacity: 1 !important;
  transform: scale(1.2);
  z-index: 1;
}

.swiper-button-prev-custom,
.swiper-button-next-custom {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 5;
  background: transparent;
  width: 32px;
  height: 32px;
  padding: 30px;
  border-radius: 50%;
  font-size: 24px;
  color: #777777;
  cursor: pointer;
  transition: all 0.3s;
  border: none;
}

.swiper-button-prev-custom {
  left: -10px;
}

.swiper-button-next-custom {
  right: 10px;
}

.swiper-button-prev-custom:hover,
.swiper-button-next-custom:hover {
  color: black;
  font-size: 30px;
}

@media (max-width: 768px) {
  .slider-container{
    width: 100vw;
  }
  .swiper-slide img {
    height: 20vh;
  }
  .my-swiper {
    padding: 50px 0; 
  overflow: visible;
}
}
@media screen and (min-width: 768px) and (max-width: 1024px) {
  .swiper-slide img {
    height: 250px;
  }
  
}
</style>