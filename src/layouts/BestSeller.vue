<template>
    <div class="category-background">
        <div class="container p-2">
          <div class="best-saler-header">
            <div class="section-title mb-4">
                <i class="fa-solid fa-list"></i>&nbsp;Best Saler
            </div>
            <div class="view-all-best-saler">
              <p>Xem tất cả &nbsp; <i class="fa-solid fa-arrow-right"></i></p>
            </div>
          </div>
            
            <div class="best-saler-wrapper position-relative">
                <swiper
                    :modules="modules"
                    :slides-per-view="2"
                    :space-between="10"
                    :breakpoints="{
                    576: { slidesPerView: 3 },
                    768: { slidesPerView: 4 },
                    992: { slidesPerView: 6 }
                    }"
                    :navigation="{
                        nextEl: '.swiper-button-next-custom-best-saler',
                        prevEl: '.swiper-button-prev-custom-best-saler'
                    }"
                    class="BestSalerSwiper"
                >
                    <swiper-slide v-for="(item, index) in bestSalerItems" :key="index">
                    <div class="card product-card h-100">
                        <img :src="item.image" class="card-img-top" alt="Product Image">
                        <div class="card-body">
                        <h5 class="card-title">{{ item.name }}</h5>
                        <p class="card-text">{{ item.description }}</p>
                        <p class="card-text"><strong>Price: {{ item.price }} VND</strong></p>
                        <!-- <button class="btn btn-primary" @click="addToCart(item)">Add to Cart</button> -->
                        </div>
                    </div>
                    </swiper-slide>
                </swiper>
                <!-- Nút điều hướng tùy chỉnh -->
                <button class="swiper-button-prev-custom-best-saler"><i class="fa-solid fa-chevron-left"></i></button>
                <button class="swiper-button-next-custom-best-saler"><i class="fa-solid fa-chevron-right"></i></button>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref  } from 'vue';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Navigation } from 'swiper/modules'
import 'swiper/css';
import 'swiper/css/navigation';

const modules = [Navigation]

const bestSalerItems = ref([
  {
    name: 'Product 1',
    description: 'Description for Product 1',
    price: 100000,
    image: '/images/product1.jpg'
  },
  {
    name: 'Product 2',
    description: 'Description for Product 2',
    price: 200000,
    image: '/images/product2.jpg'
  },
  {
    name: 'Product 3',
    description: 'Description for Product 3',
    price: 300000,
    image: '/images/product3.jpg'
  },
  {
    name: 'Product 4',
    description: 'Description for Product 4',
    price: 400000,
    image: '/images/product4.jpg'
  },
  {
    name: 'Product 5',
    description: 'Description for Product 5',
    price: 500000,
    image: '/images/product5.jpg'
  },
  {
    name: 'Product 6',
    description: 'Description for Product 6',
    price: 600000,
    image: '/images/product6.jpg'
  },
  {
    name: 'Product 7',
    description: 'Description for Product 7',
    price: 700000,
    image: '/images/product7.jpg'
  },
  {
    name: 'Product 8',
    description: 'Description for Product 8',
    price: 800000,
    image: '/images/product8.jpg'
  },
  {
    name: 'Product 9',
    description: 'Description for Product 9',
    price: 900000,
    image: '/images/product9.jpg'
  },
  {
    name: 'Product 10',
    description: 'Description for Product 10',
    price: 1000000,
    image: '/images/product10.jpg'
  },
  {
    name: 'Product 11',
    description: 'Description for Product 11',
    price: 1100000,
    image: '/images/product11.jpg'
  },
  {
    name: 'Product 12',
    description: 'Description for Product 12',
    price: 1200000,
    image: '/images/product12.jpg'
  }
]);

function addToCart(item) {
  // xử lý thêm vào giỏ hàng
}
</script>

<style scoped>
.category-background {
    padding: 30px 0;
}
.product-card {
    margin: 20px 0px;
    border: 1px solid #ddd;
}
.swiper-button-prev-custom-best-saler,
.swiper-button-next-custom-best-saler {
  position: absolute;
  top: 45%;
  transform: translateY(-50%);
  z-index: 1;
  background-color: white;
  border: 1px solid #ccc;
  width: 32px;
  height: 32px;
  padding: 30px;
  border-radius: 50%;
  font-size: 18px;
  color: #333;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 0 5px rgba(0, 0, 0, 0.1);
}

.swiper-button-prev-custom-best-saler i,
.swiper-button-next-custom-best-saler i {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  line-height: 1;
}

.swiper-button-prev-custom-best-saler:hover,
.swiper-button-next-custom-best-saler:hover {
  background-color: #f2f2f2;
}

.swiper-button-prev-custom-best-saler {
  left: -25px;
}

.swiper-button-next-custom-best-saler {
  right: -25px;
}

.best-saler-header {
  display: flex;
  gap: 20px;
  justify-content: space-between;
  align-items: center;
}

.view-all-best-saler p {
  display: flex;
  align-items: center;
  font-size: 18px;
  text-decoration: none;
  color: #ff0000;
  cursor: pointer;
}

.view-all-best-saler p:hover {
  text-decoration: underline;
}

.swiper-button-disabled {
  background-color: #eee !important;
  color: #999 !important;
  border-color: #ddd !important;
  cursor: not-allowed;
  opacity: 0.6;
}

@media (max-width: 768px) {
  .best-saler-header{
    display: flex;
    align-items: baseline;
  }
  .swiper-button-prev-custom-best-saler,
  .swiper-button-next-custom-best-saler {
    background: #cccccc1f;
  }
  .swiper-button-prev-custom-best-saler:hover,
  .swiper-button-next-custom-best-saler:hover {
    background-color: #f2f2f233;
  }
  .swiper-button-prev-custom-best-saler {
    left: -10px;
  }

  .swiper-button-next-custom-best-saler {
    right: -10px;
  }
}
</style>