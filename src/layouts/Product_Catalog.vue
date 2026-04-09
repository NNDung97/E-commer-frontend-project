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
    padding: 60px 0;
    background: white;
}

.section-title {
    font-size: 2rem;
    font-weight: 800;
    color: var(--color-text-dark);
    position: relative;
    padding-bottom: 20px;
    text-transform: uppercase;
    letter-spacing: 2px;
}

.section-title::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 100px;
    height: 4px;
    background: linear-gradient(90deg, var(--color-primary) 0%, var(--color-accent-yellow) 100%);
    border-radius: 2px;
}

/* CATEGORY ITEM STYLES */
.category-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    color: var(--color-text-dark);
    background: white;
    border-radius: var(--border-radius-large);
    box-shadow: var(--box-shadow-medium);
    transition: var(--transition-smooth);
    padding: 28px 20px;
    height: 100%;
    position: relative;
    overflow: hidden;
}

.category-item::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(90deg, var(--color-primary), var(--color-accent-yellow));
    transform: scaleX(0);
    transition: transform 0.3s ease;
};

.category-item:hover::before {
    transform: scaleX(1);
}

.category-item:hover {
    transform: translateY(-8px);
    box-shadow: var(--box-shadow-hover);
}

/* IMAGE STYLES */
.image-wrapper {
    width: 120px;
    height: 120px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--color-primary-light) 0%, #e6f7ff 100%);
    display: flex;
    justify-content: center;
    align-items: center;
    margin-bottom: 20px;
    box-shadow: 0 4px 12px rgba(0, 180, 216, 0.2);
    transition: var(--transition-smooth);
    position: relative;
}

.category-item:hover .image-wrapper {
    transform: scale(1.1) rotate(5deg);
    box-shadow: 0 6px 20px rgba(0, 180, 216, 0.3);
}

.category-image {
    max-width: 75%;
    max-height: 75%;
    object-fit: contain;
    transition: var(--transition-smooth);
}

.category-item:hover .category-image {
    transform: scale(1.15);
}

/* CATEGORY NAME STYLES */
.category-name {
    font-size: 1rem;
    font-weight: 700;
    text-align: center;
    line-height: 1.4;
    padding: 0 8px;
    color: var(--color-text-dark);
    letter-spacing: 0.3px;
}

/* SKELETON LOADER STYLES */
.is-loading .skeleton-image {
    width: 120px;
    height: 120px;
    border-radius: 50%;
}

.is-loading .skeleton-text {
    width: 80%;
    height: 1.2em;
    border-radius: 8px;
    margin-top: 8px;
}

.shimmer {
    background: var(--color-background-grey);
    background-image: linear-gradient(
        90deg,
        var(--color-background-grey) 0%,
        var(--color-background-grey-dark) 50%,
        var(--color-background-grey) 100%
    );
    background-repeat: no-repeat;
    background-size: 800px 120px;
    position: relative;
    animation: shimmer 1.5s linear infinite;
}

@keyframes shimmer {
    0% {
        background-position: -800px 0;
    }
    100% {
        background-position: 800px 0;
    }
}

@media (max-width: 768px) {
    .category-background {
        padding: 40px 0;
    }

    .section-title {
        font-size: 1.6rem;
        letter-spacing: 1px;
    }

    .category-item {
        padding: 20px 16px;
    }

    .image-wrapper {
        width: 100px;
        height: 100px;
    }

    .category-name {
        font-size: 0.9rem;
    }
}
</style>