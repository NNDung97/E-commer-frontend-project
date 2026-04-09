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
/* GENERAL STYLES */
.best-seller-section {
    padding: 60px 0;
    background: linear-gradient(180deg, transparent 0%, rgba(0, 180, 216, 0.05) 100%);
}

.best-seller-container {
    padding: 32px 28px;
    border-radius: var(--border-radius-large);
    box-shadow: var(--box-shadow-medium);
    background-color: white;
    border-top: 4px solid var(--color-primary);
}

.section-title {
    font-size: 2.2rem;
    font-weight: 800;
    color: var(--color-text-dark);
    display: flex;
    align-items: center;
    gap: 12px;
    text-transform: uppercase;
    letter-spacing: 1px;
}

.title-icon {
    font-size: 2rem;
    color: var(--color-accent-yellow);
    animation: bounce 2s infinite;
}

@keyframes bounce {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-8px); }
}

/* HEADER AND CONTROLS */
.best-seller-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 28px;
    padding-bottom: 16px;
    border-bottom: 2px solid var(--color-background-grey);
}

.view-all-best-seller {
    display: flex;
    align-items: center;
    font-size: 0.95rem;
    color: var(--color-primary);
    text-decoration: none;
    font-weight: 700;
    transition: var(--transition-smooth);
    letter-spacing: 0.5px;
}

.view-all-best-seller:hover {
    color: var(--color-accent-yellow);
    transform: translateX(6px);
}

.view-all-best-seller p {
    margin: 0;
}

.view-all-best-seller i {
    margin-left: 8px;
    transition: var(--transition-fast);
}

/* PRODUCT CARD STYLES */
.product-card {
    background: white;
    border: 1px solid var(--color-background-grey-dark);
    border-radius: var(--border-radius-medium);
    box-shadow: var(--box-shadow-soft);
    transition: var(--transition-smooth);
    overflow: hidden;
    text-decoration: none;
    color: inherit;
    display: flex;
    flex-direction: column;
    position: relative;
}

.product-card:hover {
    transform: translateY(-8px);
    box-shadow: var(--box-shadow-hover);
    border-color: var(--color-primary-light);
}

.product-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(90deg, var(--color-primary), var(--color-accent-yellow));
    transform: scaleX(0);
    transition: transform 0.3s ease;
    z-index: 10;
}

.product-card:hover::before {
    transform: scaleX(1);
}

.product-image-wrapper {
    position: relative;
    width: 100%;
    padding-top: 100%;
    overflow: hidden;
    background: var(--color-background-grey);
}

.product-image {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
    padding: 8px;
}

.product-card:hover .product-image {
    transform: scale(1.12);
}

.best-seller-label {
    position: absolute;
    top: 12px;
    left: 12px;
    background: linear-gradient(135deg, var(--color-accent-yellow) 0%, #ff8c42 100%);
    color: white;
    font-size: 0.75rem;
    font-weight: 700;
    padding: 5px 10px;
    border-radius: 6px;
    z-index: 11;
    text-transform: uppercase;
    letter-spacing: 0.3px;
    box-shadow: 0 2px 6px rgba(251, 86, 7, 0.3);
}

.card-body {
    text-align: center;
    padding: 16px;
    flex-grow: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}

.card-title {
    font-size: 0.95rem;
    font-weight: 700;
    color: var(--color-text-dark);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    margin-bottom: 6px;
}

.card-text.description {
    font-size: 0.8rem;
    color: var(--color-text-muted);
    margin-bottom: 12px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    flex-grow: 1;
}

.price {
    font-weight: 700;
    font-size: 1.1rem;
    background: linear-gradient(90deg, var(--color-accent-yellow), #ff8c42);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

/* SWIPER NAVIGATION BUTTONS */
.best-seller-wrapper .swiper-button-prev-custom-best-seller,
.best-seller-wrapper .swiper-button-next-custom-best-seller {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);
    border: none;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    font-size: 18px;
    color: white;
    cursor: pointer;
    transition: var(--transition-smooth);
    box-shadow: 0 4px 12px rgba(0, 180, 216, 0.3);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10;
}

.best-seller-wrapper .swiper-button-prev-custom-best-seller:hover,
.best-seller-wrapper .swiper-button-next-custom-best-seller:hover {
    background: linear-gradient(135deg, var(--color-primary-dark), var(--color-primary));
    transform: translateY(-50%) scale(1.1);
    box-shadow: 0 6px 20px rgba(0, 180, 216, 0.4);
}

.best-seller-wrapper .swiper-button-prev-custom-best-seller {
    left: -24px;
}

.best-seller-wrapper .swiper-button-next-custom-best-seller {
    right: -24px;
}

.swiper-button-disabled {
    opacity: 0.3;
    cursor: not-allowed;
    pointer-events: none;
}

/* RESPONSIVE STYLES */
@media (max-width: 1024px) {
    .best-seller-wrapper .swiper-button-prev-custom-best-seller,
    .best-seller-wrapper .swiper-button-next-custom-best-seller {
        width: 44px;
        height: 44px;
        font-size: 16px;
        left: -12px;
        right: -12px;
    }
}

@media (max-width: 768px) {
    .best-seller-section {
        padding: 40px 0;
    }

    .best-seller-container {
        padding: 20px 16px;
    }

    .best-seller-header {
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 12px;
    }

    .section-title {
        font-size: 1.8rem;
    }

    .best-seller-wrapper .swiper-button-prev-custom-best-seller,
    .best-seller-wrapper .swiper-button-next-custom-best-seller {
        display: none;
    }

    .card-title {
        font-size: 0.9rem;
    }

    .price {
        font-size: 1rem;
    }
}

@media (max-width: 576px) {
    .best-seller-container {
        padding: 16px 12px;
    }

    .section-title {
        font-size: 1.4rem;
    }

    .card-body {
        padding: 12px;
    }

    .title-icon {
        font-size: 1.4rem;
    }
}
</style>