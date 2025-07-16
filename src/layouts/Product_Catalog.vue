<template>
    <div class="category-background">
        <div class="container p-2">
            <div class="section-title mb-4">
                <i class="fa-solid fa-list"></i>&nbsp;DANH MỤC
            </div>
            <div class="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-6 g-3">
                <div class="col" v-for="category in categories" :key="category.id">
                    <div class="col">
                        <div class="category-item">
                            <!-- <router-link to="/products/category/{{ category.id }}"  -->
                             <router-link to=""
                            class="d-flex flex-column align-items-center justify-content-between h-100">
                                <img :src="category.image" class="img-fluid" :alt="category.name" />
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
import { ref } from 'vue';

const categories = ref([
    {
        id: 1,
        name: 'Category 1',
        description: 'Description for Category 1',
        image: '/public/products/product1.png'
    },
    {
        id: 2,
        name: 'Category 2',
        description: 'Description for Category 2',
        image: '/public/products/product2.png'
    },
    {
        id: 3,
        name: 'Category 3',
        description: 'Description for Category 3',
        image: '/public/products/product3.png'
    }
]);
</script>

<style scoped>
.category-background {
    /* height: 40vh; */
    padding: 30px 0;
}
</style>
