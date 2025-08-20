<template>
  <div class="flex flex-col md:flex-row gap-4">
    <breadcrumb />
    <!-- Sidebar filter -->
    <aside class="filter-sidebar">
      <h3 class="font-bold mb-2">Bộ lọc</h3>
      <!-- Filter options here -->
    </aside>

    <!-- Product List -->
    <main class="md:w-3/4 flex-1">
      <h2 class="text-2xl font-bold mb-4">{{ categoryName }}</h2>

      <!-- Sort options -->
      <div class="flex justify-end mb-2">
        <select v-model="sortOption" class="border px-2 py-1 rounded">
          <option value="default">Mặc định</option>
          <option value="price_asc">Giá tăng dần</option>
          <option value="price_desc">Giá giảm dần</option>
        </select>
      </div>

      <!-- Product Grid -->
      <!-- <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        <ProductCard
          v-for="product in filteredProducts"
          :key="product.id"
          :product="product"
        />
      </div> -->

      <!-- Pagination -->
      <!-- <div class="mt-6 flex justify-center">
        <Pagination :total="totalPages" v-model="currentPage" />
      </div> -->
    </main>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import breadcrumb from '../components/breadcrumb.vue';
// import ProductCard from '@/components/ProductCard.vue';
// import Pagination from '@/components/Pagination.vue';

const categoryName = 'Giày dép';
const sortOption = ref('default');
const currentPage = ref(1);
const totalPages = 5;

// Fake product list
const products = [/* ... */];

const filteredProducts = computed(() => {
  // Sort logic here
  return products;
});
</script>
