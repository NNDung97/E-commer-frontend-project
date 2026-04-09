<template>
  <div class="product-list-container">
    <!-- Header with Search & Filters -->
    <div class="product-header">
      <div class="search-box">
        <input
          v-model="searchQuery"
          @input="handleSearch"
          type="text"
          placeholder="Search products..."
          class="search-input"
        />
        <button class="search-btn">🔍</button>
      </div>

      <div class="filters">
        <!-- Sort Dropdown -->
        <select v-model="selectedSort" @change="handleSort" class="filter-select">
          <option value="newest">Newest</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="popular">Most Popular</option>
        </select>

        <!-- Category Filter -->
        <select v-model="selectedCategory" @change="handleCategory" class="filter-select">
          <option value="">All Categories</option>
          <option v-for="cat in productStore.categories" :key="cat.id" :value="cat.id">
            {{ cat.name }}
          </option>
        </select>

        <!-- Price Range Slider -->
        <div class="price-filter">
          <label>Price Range: ${{ minPrice }} - ${{ maxPrice }}</label>
          <input
            type="range"
            v-model="minPrice"
            min="0"
            max="1000000"
            class="price-slider"
            @change="handlePriceChange"
          />
          <input
            type="range"
            v-model="maxPrice"
            min="0"
            max="1000000"
            class="price-slider"
            @change="handlePriceChange"
          />
        </div>
      </div>
    </div>

    <!-- Error Message -->
    <ErrorAlert
      v-if="productStore.error"
      :message="productStore.error"
      @close="productStore.error = null"
      @retry="productStore.fetchProducts"
    />

    <!-- Loading State -->
    <SkeletonLoader v-if="productStore.loading" :count="12" />

    <!-- Empty State -->
    <EmptyState
      v-else-if="!productStore.loading && productStore.products.length === 0"
      type="no-products"
      title="No products found"
      description="Try adjusting your search filters or browse other categories"
      action-text="Clear Filters"
      @action="productStore.resetFilters"
    />

    <!-- Products Grid -->
    <div v-else class="products-grid">
      <ProductCard
        v-for="product in productStore.products"
        :key="product.id"
        :product="product"
        @add-to-cart="addToCart"
        @view-details="viewProduct"
      />
    </div>

    <!-- Pagination -->
    <Pagination
      v-if="productStore.pagination.totalPages > 1"
      :current-page="productStore.pagination.page"
      :total-pages="productStore.pagination.totalPages"
      @page-change="handlePageChange"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useProductStore } from '../../store/productsNew'
import { useCartStore } from '../../store/cartNew'
import ErrorAlert from '../base/ErrorAlert.vue'
import EmptyState from '../base/EmptyState.vue'
import SkeletonLoader from '../base/SkeletonLoader.vue'
import Pagination from '../base/Pagination.vue'
import ProductCard from './ProductCard.vue'

const router = useRouter()
const productStore = useProductStore()
const cartStore = useCartStore()

const searchQuery = ref('')
const selectedSort = ref('newest')
const selectedCategory = ref('')
const minPrice = ref(0)
const maxPrice = ref(1000000)

onMounted(() => {
  productStore.fetchCategories()
  productStore.fetchProducts()
})

const handleSearch = (e) => {
  searchQuery.value = e.target.value
  productStore.setSearchQuery(searchQuery.value)
}

const handleSort = () => {
  productStore.setSortBy(selectedSort.value)
}

const handleCategory = () => {
  productStore.setCategory(selectedCategory.value)
}

const handlePriceChange = () => {
  productStore.setPriceRange(minPrice.value, maxPrice.value)
}

const handlePageChange = (page) => {
  productStore.setPage(page)
  window.scrollTo(0, 0)
}

const addToCart = (product) => {
  cartStore.addToCart(product, 1)
  // Show toast notification (you can add a notification store)
  console.log('Added to cart:', product.name)
}

const viewProduct = (productId) => {
  router.push({ name: 'product-details', params: { id: productId } })
}
</script>

<style scoped>
.product-list-container {
  padding: 20px;
  max-width: 1400px;
  margin: 0 auto;
}

.product-header {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 30px;
}

.search-box {
  display: flex;
  gap: 8px;
}

.search-input {
  flex: 1;
  padding: 12px 16px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 14px;
}

.search-input:focus {
  outline: none;
  border-color: #3498db;
}

.search-btn {
  padding: 12px 20px;
  background: #3498db;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 16px;
}

.search-btn:hover {
  background: #2980b9;
}

.filters {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.filter-select {
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
}

.price-filter {
  display: flex;
  align-items: center;
  gap: 8px;
}

.price-filter label {
  font-size: 13px;
  white-space: nowrap;
}

.price-slider {
  width: 120px;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}

@media (max-width: 768px) {
  .product-header {
    flex-direction: column;
  }

  .filters {
    flex-direction: column;
  }

  .products-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 480px) {
  .products-grid {
    grid-template-columns: 1fr;
  }
}
</style>
