<template>
    <div class="flash-sale-section">
        <div class="flash-sale-container container">
            <div class="flash-sale-header">
                <div class="flash-sale-title">
                    <div class="section-title">
                        <i class="fas fa-bolt title-icon"></i>
                        Flash Sale
                    </div>
                    <div class="countdown-box">
                        <span class="countdown-label">Kết thúc trong:</span>
                        <div class="countdown-digits">
                            <span class="digit-box">{{ formattedHours }}</span>
                            <span class="separator">:</span>
                            <span class="digit-box">{{ formattedMinutes }}</span>
                            <span class="separator">:</span>
                            <span class="digit-box">{{ formattedSeconds }}</span>
                        </div>
                    </div>
                </div>
                <div class="flash-sale-controls">
                    <a href="#" class="view-all-flash-sale">
                        <p>Xem tất cả</p>
                        <i class="fa-solid fa-arrow-right"></i>
                    </a>
                </div>
            </div>
            
            <div class="flash-sale-wrapper position-relative">
                <swiper
                    :modules="modules"
                    :slides-per-view="2"
                    :space-between="10"
                    :breakpoints="{
                        576: { slidesPerView: 3, spaceBetween: 15 },
                        768: { slidesPerView: 4, spaceBetween: 20 },
                        992: { slidesPerView: 5, spaceBetween: 25 }
                    }"
                    :navigation="{
                        nextEl: '.swiper-button-next-custom',
                        prevEl: '.swiper-button-prev-custom'
                    }"
                    class="mySwiper"
                >
                    <swiper-slide v-for="(item, index) in flashSaleItems" :key="index">
                        <router-link to="/product-item" class="card product-card h-100">
                            <div class="product-image-wrapper">
                                <img :src="item.image" class="product-image" :alt="item.name">
                                <div class="discount-label">-{{ item.discount }}%</div>
                            </div>
                            <div class="card-body">
                                <h5 class="card-title">{{ item.name }}</h5>
                                <p class="card-text description">{{ item.description }}</p>
                                <p class="card-text price">
                                    <span class="old-price">{{ item.oldPrice.toLocaleString('vi-VN') }} VND</span>
                                    <span class="new-price">{{ item.price.toLocaleString('vi-VN') }} VND</span>
                                </p>
                                <div class="sold-progress-wrapper">
                                    <div class="progress-fill" :style="{ width: item.soldRate + '%' }"></div>
                                    <span class="sold-text">Đã bán {{ item.soldRate }}%</span>
                                </div>
                            </div>
                        </router-link>
                    </swiper-slide>
                </swiper>
                <div class="swiper-buttons-wrapper">
                    <button class="swiper-button-prev-custom"><i class="fa-solid fa-chevron-left"></i></button>
                    <button class="swiper-button-next-custom"><i class="fa-solid fa-chevron-right"></i></button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

const modules = [Navigation];
const countdown = ref(7140); 

// Thuộc tính tính toán để định dạng thời gian
const formattedHours = computed(() => Math.floor(countdown.value / 3600).toString().padStart(2, '0'));
const formattedMinutes = computed(() => Math.floor((countdown.value % 3600) / 60).toString().padStart(2, '0'));
const formattedSeconds = computed(() => (countdown.value % 60).toString().padStart(2, '0'));

onMounted(() => {
    const timer = setInterval(() => {
        if (countdown.value > 0) {
            countdown.value--;
        } else {
            clearInterval(timer);
        }
    }, 1000);
});

const flashSaleItems = ref([
    {
        name: 'Product 1',
        description: 'Description for Product 1',
        price: 100000,
        oldPrice: 150000,
        soldRate: 80,
        image: 'https://princesswhite.net/wp-content/uploads/2019/01/son-m%C3%94i-revolution-lipstck-cam-%C4%90%E1%BA%A5t-2-1.png',
        discount: Math.floor(((150000 - 100000) / 150000) * 100)
    },
    {
        name: 'Product 2',
        description: 'Description for Product 2',
        price: 200000,
        oldPrice: 250000,
        soldRate: 65,
        image: 'https://cdn.example.com/images/product2.jpg',
        discount: Math.floor(((250000 - 200000) / 250000) * 100)
    },
    {
        name: 'Product 3',
        description: 'Description for Product 3',
        price: 300000,
        oldPrice: 400000,
        soldRate: 90,
        image: 'https://cdn.example.com/images/product3.jpg',
        discount: Math.floor(((400000 - 300000) / 400000) * 100)
    },
    {
        name: 'Product 4',
        description: 'Description for Product 4',
        price: 400000,
        oldPrice: 500000,
        soldRate: 50,
        image: 'https://cdn.example.com/images/product4.jpg',
        discount: Math.floor(((500000 - 400000) / 500000) * 100)
    },
    {
        name: 'Product 5',
        description: 'Description for Product 5',
        price: 500000,
        oldPrice: 700000,
        soldRate: 75,
        image: 'https://cdn.example.com/images/product5.jpg',
        discount: Math.floor(((700000 - 500000) / 700000) * 100)
    },
    {
        name: 'Product 6',
        description: 'Description for Product 6',
        price: 600000,
        oldPrice: 800000,
        soldRate: 85,
        image: 'https://cdn.example.com/images/product6.jpg',
        discount: Math.floor(((800000 - 600000) / 800000) * 100)
    },
]);
</script>

<style scoped>
/* FLASH SALE SECTION */
.flash-sale-section {
    padding: 2rem 0;
}
.flash-sale-container {
    background-color: #ff5e7d;
    border-radius: 1.5rem;
    box-shadow: 0 0.75rem 1.5rem rgba(255, 94, 125, 0.3);
    padding: 2rem;
}

/* HEADER AND TITLE */
.flash-sale-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 2rem;
    color: #fff;
    flex-wrap: wrap;
}
.flash-sale-title {
    display: flex;
    align-items: center;
    gap: 20px;
}
.section-title {
    font-size: 2.5rem;
    font-weight: 800;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
    display: flex;
    align-items: center;
    gap: 10px;
}
.title-icon {
    font-size: 2.2rem;
    animation: pulse 1.5s infinite;
}
.flash-sale-controls {
    display: flex;
    align-items: center;
    gap: 15px;
}
.view-all-flash-sale {
    background: rgba(255, 255, 255, 0.25);
    padding: 0.5rem 1rem;
    border-radius: 1.5rem;
    color: #ffffff;
    display: flex;
    align-items: center;
    gap: 8px;
    transition: all 0.3s ease;
    text-decoration: none;
    font-weight: 600;
}
.view-all-flash-sale:hover {
    transform: scale(1.05);
    background: rgba(255, 255, 255, 0.4);
}
.view-all-flash-sale p {
    margin: 0;
}
.view-all-flash-sale i {
    font-size: 1rem;
    transition: transform 0.3s ease;
}
.view-all-flash-sale:hover i {
    transform: translateX(5px);
}

/* COUNTDOWN BOX */
.countdown-box {
    display: flex;
    align-items: center;
    gap: 10px;
}
.countdown-label {
    font-size: 1rem;
    font-weight: 500;
    color: #fff;
    text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.2);
}
.countdown-digits {
    display: flex;
    align-items: center;
    gap: 5px;
    background-color: #000;
    color: #fff;
    padding: 5px 10px;
    border-radius: 8px;
    box-shadow: inset 0 2px 5px rgba(0, 0, 0, 0.3);
}
.digit-box {
    padding: 4px 6px;
    font-size: 1.2rem;
    font-weight: bold;
    text-align: center;
    font-family: 'Courier New', monospace;
}
.separator {
    font-size: 1.2rem;
    font-weight: bold;
    color: #fff;
    font-family: 'Courier New', monospace;
}

/* PRODUCT CARDS */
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
    margin: 1rem 0;
}
.product-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 1rem 1.5rem rgba(0, 0, 0, 0.2);
}
.product-image-wrapper {
    position: relative;
    width: 100%;
    padding-top: 100%;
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
.card-body {
    text-align: center;
    padding: 15px;
    flex-grow: 1;
}
.card-title {
    font-size: 1.1rem;
    font-weight: 700;
    color: #333;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}
.card-text.description {
    font-size: 0.9em;
    color: #666;
    margin-bottom: 5px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}
.card-text.price {
    font-weight: bold;
    margin-top: 10px;
    display: block;
}
.old-price {
    color: #999;
    text-decoration: line-through;
    font-size: 0.9em;
    display: block;
}
.new-price {
    color: #ff5e7d;
    font-size: 1.2em;
    display: block;
}
.discount-label {
    position: absolute;
    top: 15px;
    right: 15px;
    background: #ffc107;
    color: #fff;
    font-size: 0.9em;
    font-weight: 700;
    padding: 5px 10px;
    border-radius: 8px;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
    z-index: 10;
    animation: float 2s infinite ease-in-out;
}
.sold-progress-wrapper {
    width: 90%;
    margin: 1rem auto 0;
    height: 10px;
    background-color: #fce4ec;
    border-radius: 10px;
    overflow: hidden;
    position: relative;
    box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.1);
}
.progress-fill {
    background: linear-gradient(90deg, #ff5e7d, #e91e63);
    height: 100%;
    border-radius: 10px;
    transition: width 0.6s ease;
}
.sold-text {
    font-size: 0.85rem;
    color: #666;
    font-weight: 600;
    margin-top: 5px;
    position: absolute;
    top: -20px;
    left: 50%;
    transform: translateX(-50%);
    text-align: center;
}

/* SWIPER NAVIGATION BUTTONS */
.swiper-buttons-wrapper {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: calc(100% + 50px); /* Bù trừ khoảng cách để nút nằm ngoài */
    left: -25px; /* Dịch sang trái */
    display: flex;
    justify-content: space-between;
    z-index: 10;
    pointer-events: none;
}
.swiper-button-prev-custom,
.swiper-button-next-custom {
    position: static;
    pointer-events: auto;
    background-color: #fff;
    border: none;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    font-size: 18px;
    color: #ff5e7d;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    display: flex;
    align-items: center;
    justify-content: center;
}
.swiper-button-prev-custom:hover,
.swiper-button-next-custom:hover {
    background-color: #f8f8f8;
    transform: scale(1.1);
}
.swiper-button-disabled {
    opacity: 0.4;
    cursor: not-allowed;
    pointer-events: none;
}

/* ANIMATIONS */
@keyframes pulse {
    0% { transform: scale(1); }
    50% { transform: scale(1.1); }
    100% { transform: scale(1); }
}

/* RESPONSIVE STYLES */
@media (max-width: 768px) {
    .flash-sale-container {
        padding: 1.5rem 1rem;
    }
    .flash-sale-header {
        flex-direction: column;
        align-items: flex-start;
    }
    .flash-sale-title {
        flex-direction: row;
        gap: 15px;
        margin-bottom: 10px;
    }
    .flash-sale-controls {
        width: 100%;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 1rem;
    }
    .section-title {
        font-size: 2rem;
    }
    .countdown-box {
        flex-direction: row;
        align-items: center;
        gap: 5px;
    }
    .countdown-label {
        font-size: 0.8rem;
    }
    .view-all-flash-sale p {
        display: none;
    }
    /* Điều chỉnh nút điều hướng trên mobile */
    .swiper-buttons-wrapper {
        width: 100%;
        left: 0;
        padding: 0 5px;
    }
    .swiper-button-prev-custom,
    .swiper-button-next-custom {
        width: 30px;
        height: 30px;
        font-size: 14px;
        box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);
    }
}
@media (max-width: 480px) {
    .flash-sale-container {
        padding: 1rem 0.5rem;
    }
    .section-title {
        font-size: 1.5rem;
    }
    .title-icon {
        font-size: 1.5rem;
    }
    .digit-box, .separator {
        font-size: 1rem;
    }
    .card-title {
        font-size: 1rem;
    }
    .new-price {
        font-size: 1.1em;
    }
}
</style>