<template>
    <div class="category-background">
        <div class="container p-2">
            <div class="d-flex justify-content-center align-items-center">
                <div class="section-title mb-4">
                    <!-- <i class="fa-solid fa-list"></i>&nbsp; -->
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
</template>
<script setup>
import { ref, onMounted } from 'vue';
import { useCategory } from '../store/category';
import { getFullImageUrl } from '../utils/index'

const categories = useCategory()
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

<style scoped>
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
</style>
