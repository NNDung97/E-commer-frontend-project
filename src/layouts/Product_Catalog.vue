<!-- <template>
    <div class="category-background">
        <div class="container p-2">
            <div class="d-flex justify-content-center align-items-center">
                <div class="section-title mb-4">
                    DANH MỤC
                </div>
            </div>
            
            <div v-if="categorylist.length == 0" class="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-6 g-3 justify-content-center">
                <div class="col" v-for="n in 5" :key="n">
                    <div class="col">
                        <div class="category-item">
                            <div class="skeleton-image shimmer mb-2"></div>
                            <div class="skeleton-text shimmer"></div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-6 g-3 justify-content-center">
                <div class="col" v-for="category in categorylist" :key="category.id">
                    <div class="col">
                        <div class="category-item">
                            <router-link :to="{ name: 'collections', params: { slug: category.slug } }"
                            class="d-flex flex-column align-items-center justify-content-between h-100">
                                <img :src="getFullImageUrl(category.image_link)" class="img-fluid" :alt="category.name" />
                            </router-link>
                            {{ category.name }}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template> -->
<template>
    <div class="category-background">
        <div class="container py-4">
            <div class="d-flex justify-content-center align-items-center">
                <div class="section-title mb-4">
                    DANH MỤC
                </div>
            </div>

            <div v-if="categorylist.length === 0" class="row row-cols-2 row-cols-md-4 row-cols-lg-4 g-3">
                <div class="col" v-for="n in 4" :key="n">
                    <div class="category-item is-loading">
                        <div class="skeleton-image shimmer mb-2"></div>
                        <div class="skeleton-text shimmer"></div>
                    </div>
                </div>
            </div>

            <div v-else class="row row-cols-2 row-cols-md-4 row-cols-lg-4 g-3">
                <div class="col" v-for="category in categorylist" :key="category.id">
                    <router-link :to="{ name: 'collections', params: { slug: category.slug } }" class="category-item">
                        <div class="image-wrapper">
                            <img :src="getFullImageUrl(category.image_link)" class="category-image" :alt="category.name" />
                        </div>
                        <div class="category-name">
                            {{ category.name }}
                        </div>
                    </router-link>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup>
import { ref, onMounted } from 'vue';
import { useCategoryStore } from '../store/category';
import { getFullImageUrl } from '../utils/index'

const categories = useCategoryStore()
const categorylist = ref([])

onMounted(async () => {
    const result = await categories.getAllCategories();
    
    if (Array.isArray(result)) {
        categorylist.value = result;
    } else {
        categorylist.value = [];
    }
});

</script>

<!-- <style scoped>
.category-background {
    /* height: 40vh; */
    padding: 30px 0;
}

.category-item{
 display: flex;
 flex-direction: column;
 box-shadow: 3px 5px 10px rgb(216, 216, 216);
 align-items: center;
}
</style> -->
<style scoped>
/* GENERAL STYLES */
.category-background {
    padding: 40px 0;
    /* background-color: #fcf6f9; Màu hồng nhạt hơn, trang nhã hơn */
}

.section-title {
    font-size: 1.8rem;
    font-weight: 700;
    color: #4a4a4a;
    position: relative;
    padding-bottom: 10px;
}

.section-title::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 60px;
    height: 3px;
    background-color: #f7a8b8; /* Màu hồng đậm hơn, tạo điểm nhấn */
    border-radius: 2px;
}

/* CATEGORY ITEM STYLES */
.category-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-decoration: none;
    color: #333;
    background-color: #fff;
    border-radius: 15px; /* Bo tròn mạnh hơn */
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08); /* Đổ bóng nhẹ nhàng, hiện đại */
    transition: transform 0.3s ease, box-shadow 0.3s ease; /* Thêm transition cho hiệu ứng mượt mà */
    padding: 20px;
    height: 100%;
}

.category-item:hover {
    transform: translateY(-5px); /* Nâng nhẹ item lên khi hover */
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15); /* Đổ bóng đậm hơn khi hover */
}

/* IMAGE STYLES */
.image-wrapper {
    width: 100px;
    height: 100px;
    border-radius: 50%; /* Tạo hình tròn cho icon/ảnh */
    background: #fdf3f6; /* Màu nền nhẹ nhàng cho hình tròn */
    display: flex;
    justify-content: center;
    align-items: center;
    margin-bottom: 15px;
    box-shadow: inset 0 0 10px rgba(0, 0, 0, 0.05); /* Bóng mờ bên trong */
}

.category-image {
    max-width: 70%; /* Giảm kích thước ảnh trong hình tròn */
}

/* CATEGORY NAME STYLES */
.category-name {
    font-size: 1rem;
    font-weight: 600;
    text-align: center;
    line-height: 1.3;
    padding: 0 5px;
}

/* SKELETON LOADER STYLES */
.is-loading .skeleton-image {
    width: 100px;
    height: 100px;
    border-radius: 50%;
}
.is-loading .skeleton-text {
    width: 80%;
    height: 1.2em;
    border-radius: 4px;
}

.shimmer {
    background: #f6f7f8;
    background-image: linear-gradient(to right, #f6f7f8 0%, #edeef1 20%, #f6f7f8 40%, #f6f7f8 100%);
    background-repeat: no-repeat;
    background-size: 800px 104px;
    position: relative;
    -webkit-animation: shimmer 1.2s linear infinite;
    animation: shimmer 1.2s linear infinite;
}

@-webkit-keyframes shimmer {
    0% {
        background-position: -468px 0;
    }
    100% {
        background-position: 468px 0;
    }
}
@keyframes shimmer {
    0% {
        background-position: -468px 0;
    }
    100% {
        background-position: 468px 0;
    }
}
</style>