<template>
  <div class="brand-carousel">
    <div class="d-flex justify-content-center align-items-center">
      <div class="section-title mb-4">TOP THƯƠNG HIỆU NỔI BẬT</div>
    </div>
    
    <swiper
      :modules="modules"
      :effect="'coverflow'"
      :grabCursor="true"
      :centeredSlides="true"
      :slidesPerView="'auto'"
      :coverflowEffect="{
        rotate: 50,
        stretch: 0,
        depth: 100,
        modifier: 1,
        slideShadows: false,
      }"
      :loop="true"
      :autoplay="{
        delay: 2500,
        disableOnInteraction: false,
      }"
      :breakpoints="{
        0: {
          slidesPerView: 1,
          spaceBetween: 10,
        },
        768: {
          slidesPerView: 3,
          spaceBetween: 10,
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 10,
        },
      }"
    >
      <swiper-slide v-for="(brand, index) in brands" :key="index">
        <img :src="brand.logo" alt="Brand Logo" class="brand-logo" />
      </swiper-slide>
    </swiper>
  </div>
</template>

<script>
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Autoplay, EffectCoverflow } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-coverflow';

export default {
  components: {
    Swiper,
    SwiperSlide,
  },
  data() {
    return {
      modules: [Autoplay, EffectCoverflow],
      brands: [
        { logo: './images/logo1.png' },
        { logo: './images/brand2.jpg' },
        { logo: './images/brand3.jpg' },
        { logo: './images/brand4.jpg' },
        { logo: './images/brand5.jpg' },
        { logo: './images/brand6.jpg' },
        { logo: './images/brand7.jpg' },
      ],
    };
  },
};
</script>

<style scoped>
.brand-carousel {
  width: 70%;
  margin: 0 auto;
  padding: 20px 0;
}

.title {
  font-size: 1.5rem;
  margin-bottom: 1rem;
  font-weight: bold;
  color: #2d1a73;
  text-align: center;
}

.swiper {
  width: 100%;
  height: 250px; /* Adjust height as needed */
}

.swiper-slide {
  display: flex;
  justify-content: center;
  align-items: center;
  background: transparent;
  transition: transform 0.3s ease;
}

.brand-logo {
  width: 100%;
  max-width: 200px; /* Adjust logo size */
  height: auto;
  object-fit: contain;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}
</style>