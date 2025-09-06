<template>
    <div class="best-seller-section">
        <div class="best-seller-container container">
            <div class="best-seller-header">
                <div class="section-title">
                    <i class="fas fa-medal title-icon"></i>
                    Best Seller
                </div>
                <a href="#" class="view-all-best-seller">
                    <p>Xem tất cả</p>
                    <i class="fa-solid fa-arrow-right"></i>
                </a>
            </div>
            
            <div class="best-seller-wrapper position-relative">
                <swiper
                    :modules="modules"
                    :slides-per-view="2"
                    :space-between="10"
                    :breakpoints="{
                        480: { slidesPerView: 2, spaceBetween: 10 },
                        576: { slidesPerView: 3, spaceBetween: 15 },
                        768: { slidesPerView: 4, spaceBetween: 20 },
                        992: { slidesPerView: 6, spaceBetween: 25 }
                    }"
                    :navigation="{
                        nextEl: '.swiper-button-next-custom-best-seller',
                        prevEl: '.swiper-button-prev-custom-best-seller'
                    }"
                    class="mySwiper"
                >
                    <swiper-slide v-for="(item, index) in bestSellerItems" :key="index">
                        <router-link to="/product-item" class="card product-card h-100">
                            <div class="product-image-wrapper">
                                <img :src="item.image" class="product-image" :alt="item.name">
                                <div class="best-seller-label">Best Seller</div>
                            </div>
                            <div class="card-body">
                                <h5 class="card-title">{{ item.name }}</h5>
                                <p class="card-text description">{{ item.description }}</p>
                                <div class="price">{{ item.price.toLocaleString('vi-VN') }} VND</div>
                            </div>
                        </router-link>
                    </swiper-slide>
                </swiper>
                <button class="swiper-button-prev-custom-best-seller"><i class="fa-solid fa-chevron-left"></i></button>
                <button class="swiper-button-next-custom-best-seller"><i class="fa-solid fa-chevron-right"></i></button>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

const modules = [Navigation];

const bestSellerItems = ref([
    {
        name: 'Product 1',
        description: 'Description for Product 1',
        price: 100000,
        image: 'https://princesswhite.net/wp-content/uploads/2019/01/son-m%C3%94i-revolution-lipstck-cam-%C4%90%E1%BA%A5t-2-1.png'
    },
    {
        name: 'Product 2',
        description: 'Description for Product 2',
        price: 200000,
        image: 'https://cdn.example.com/images/product2.jpg'
    },
    {
        name: 'Product 3',
        description: 'Description for Product 3',
        price: 300000,
        image: 'https://cdn.example.com/images/product3.jpg'
    },
    {
        name: 'Product 4',
        description: 'Description for Product 4',
        price: 400000,
        image: 'https://cdn.example.com/images/product4.jpg'
    },
    {
        name: 'Product 5',
        description: 'Description for Product 5',
        price: 500000,
        image: 'https://cdn.example.com/images/product5.jpg'
    },
    {
        name: 'Product 6',
        description: 'Description for Product 6',
        price: 600000,
        image: 'https://cdn.example.com/images/product6.jpg'
    },
    {
        name: 'Product 7',
        description: 'Description for Product 7',
        price: 700000,
        image: 'https://cdn.example.com/images/product7.jpg'
    },
    {
        name: 'Product 8',
        description: 'Description for Product 8',
        price: 800000,
        image: 'https://cdn.example.com/images/product8.jpg'
    },
    {
        name: 'Product 9',
        description: 'Description for Product 9',
        price: 900000,
        image: 'https://cdn.example.com/images/product9.jpg'
    },
    {
        name: 'Product 10',
        description: 'Description for Product 10',
        price: 1000000,
        image: 'https://cdn.example.com/images/product10.jpg'
    },
    {
        name: 'Product 11',
        description: 'Description for Product 11',
        price: 1100000,
        image: 'https://cdn.example.com/images/product11.jpg'
    },
    {
        name: 'Product 12',
        description: 'Description for Product 12',
        price: 1200000,
        image: 'https://cdn.example.com/images/product12.jpg'
    }
]);
</script>

<style scoped>
/* GENERAL STYLES (No changes needed here) */
.best-seller-section {
    padding: 3rem 0;
}
.best-seller-container {
    padding: 2rem;
    border-radius: 1.5rem;
    box-shadow: 0 0.75rem 1.5rem rgba(255, 94, 125, 0.1);
    background-color: #fff;
}
.section-title {
    font-size: 2.5rem;
    font-weight: 800;
    color: #4b0082; /* Màu tím đậm cho tiêu đề */
    display: flex;
    align-items: center;
    gap: 10px;
}
.title-icon {
    font-size: 2.2rem;
    color: #ffc107;
}

/* HEADER AND CONTROLS (No changes needed here) */
.best-seller-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 2rem;
}
.view-all-best-seller {
    display: flex;
    align-items: center;
    font-size: 1.1rem;
    color: #ff5e7d;
    text-decoration: none;
    font-weight: 600;
    transition: all 0.3s ease;
}
.view-all-best-seller:hover {
    color: #e91e63;
    transform: translateX(5px);
}
.view-all-best-seller p {
    margin: 0;
}
.view-all-best-seller i {
    margin-left: 8px;
}

/* PRODUCT CARD STYLES (No changes needed here) */
.product-card {
    background-color: #fff;
    border: none;
    border-radius: 1rem;
    box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.1);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    overflow: hidden;
    text-decoration: none;
    color: inherit;
    display: flex;
    flex-direction: column;
}
.product-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 1rem 1.5rem rgba(0, 0, 0, 0.2);
}
.product-image-wrapper {
    position: relative;
    width: 100%;
    padding-top: 100%; /* Aspect ratio 1:1 */
    overflow: hidden;
}
.product-image {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: contain;
    transition: transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    padding: 10px;
}
.product-card:hover .product-image {
    transform: scale(1.1);
}
.best-seller-label {
    position: absolute;
    top: 15px;
    left: 15px;
    background-color: #ff5e7d;
    color: #fff;
    font-size: 0.8em;
    font-weight: 700;
    padding: 4px 8px;
    border-radius: 6px;
    z-index: 10;
}
.card-body {
    text-align: center;
    padding: 15px;
    flex-grow: 1;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
}
.card-title {
    font-size: 1.1rem;
    font-weight: 700;
    color: #333;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    margin-bottom: 5px;
}
.card-text.description {
    font-size: 0.9em;
    color: #666;
    margin-bottom: 10px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}
.price {
    font-weight: bold;
    color: #ff5e7d;
    font-size: 1.2em;
}

/* SWIPER NAVIGATION BUTTONS (Updated styles) */
.best-seller-wrapper .swiper-button-prev-custom-best-seller,
.best-seller-wrapper .swiper-button-next-custom-best-seller {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    background-color: #fff;
    border: none;
    width: 45px;
    height: 45px;
    border-radius: 50%;
    font-size: 20px;
    color: #ff5e7d;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10;
}
.best-seller-wrapper .swiper-button-prev-custom-best-seller:hover,
.best-seller-wrapper .swiper-button-next-custom-best-seller:hover {
    background-color: #f8f8f8;
    transform: translateY(-50%) scale(1.1);
}
.best-seller-wrapper .swiper-button-prev-custom-best-seller {
    left: -20px;
}
.best-seller-wrapper .swiper-button-next-custom-best-seller {
    right: -20px;
}
.swiper-button-disabled {
    opacity: 0.4;
    cursor: not-allowed;
    pointer-events: none;
}

/* RESPONSIVE STYLES (UPDATED) */
@media (max-width: 991px) {
    .best-seller-wrapper .swiper-button-prev-custom-best-seller,
    .best-seller-wrapper .swiper-button-next-custom-best-seller {
        width: 40px;
        height: 40px;
        font-size: 16px;
    }
}

@media (max-width: 767px) {
    .best-seller-section {
        padding: 2rem 0;
    }
    .best-seller-container {
        padding: 1.5rem 1rem;
    }
    .best-seller-header {
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 1rem;
    }
    .section-title {
        font-size: 2rem;
    }
    .best-seller-wrapper .swiper-button-prev-custom-best-seller,
    .best-seller-wrapper .swiper-button-next-custom-best-seller {
        display: none;
    }
}

@media (max-width: 575px) {
    .best-seller-container {
        padding: 1rem 0.5rem;
    }
    .section-title {
        font-size: 1.5rem;
    }
    .card-title {
        font-size: 1rem;
    }
    .price {
        font-size: 1.1em;
    }
}
</style>