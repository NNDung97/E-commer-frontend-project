<template>
  <div class="product-card">
    <!-- Image with Wishlist & Discount Badge -->
    <div class="product-image-wrapper">
      <img :src="product.image" :alt="product.name" class="product-image" />

      <div v-if="product.discount" class="discount-badge">
        -{{ product.discount }}%
      </div>

      <button class="wishlist-btn" @click="toggleWishlist">
        {{ isWishlisted ? '❤️' : '🤍' }}
      </button>

      <button v-if="inStock" class="quick-add-btn" @click="$emit('add-to-cart', product)">
        + Add
      </button>
      <div v-else class="out-of-stock">Out of Stock</div>
    </div>

    <!-- Product Info -->
    <div class="product-info">
      <!-- Category -->
      <span class="product-category">{{ product.category }}</span>

      <!-- Name & Link -->
      <h3 class="product-name">
        <a href="#" @click.prevent="$emit('view-details', product.id)">
          {{ product.name }}
        </a>
      </h3>

      <!-- Rating -->
      <div class="product-rating">
        <span class="stars">{{ renderStars(product.rating || 0) }}</span>
        <span class="rating-text">({{ product.reviews || 0 }})</span>
      </div>

      <!-- Description (truncated) -->
      <p class="product-description">
        {{ truncateText(product.description, 60) }}
      </p>

      <!-- Price -->
      <div class="product-price">
        <span v-if="product.originalPrice" class="original-price">
          ${{ product.originalPrice }}
        </span>
        <span class="current-price">${{ product.price }}</span>
      </div>

      <!-- Stock Status -->
      <div class="stock-status">
        <span v-if="inStock" class="in-stock">✓ In Stock</span>
        <span v-else class="out-of-stock">Out of Stock</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
})

defineEmits(['add-to-cart', 'view-details'])

const isWishlisted = ref(false)

const inStock = computed(
  () => props.product.stock > 0
)

const toggleWishlist = () => {
  isWishlisted.value = !isWishlisted.value
  // TODO: Call API to add/remove from wishlist
}

const truncateText = (text, length) => {
  if (!text) return ''
  return text.length > length ? text.substring(0, length) + '...' : text
}

const renderStars = (rating) => {
  const stars = '★'.repeat(Math.floor(rating)) + '☆'.repeat(5 - Math.floor(rating))
  return stars
}
</script>

<style scoped>
.product-card {
  background: white;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.product-card:hover {
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  transform: translateY(-4px);
}

.product-image-wrapper {
  position: relative;
  width: 100%;
  padding-top: 100%;
  background: #f9f9f9;
  overflow: hidden;
}

.product-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.product-card:hover .product-image {
  transform: scale(1.05);
}

.discount-badge {
  position: absolute;
  top: 8px;
  right: 8px;
  background: #e74c3c;
  color: white;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
}

.wishlist-btn {
  position: absolute;
  top: 8px;
  left: 8px;
  background: rgba(255, 255, 255, 0.9);
  border: none;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  cursor: pointer;
  font-size: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
}

.wishlist-btn:hover {
  background: white;
}

.quick-add-btn {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: rgba(52, 152, 219, 0.95);
  color: white;
  border: none;
  padding: 10px;
  cursor: pointer;
  font-weight: 600;
  transition: background 0.3s;
}

.quick-add-btn:hover {
  background: rgba(41, 128, 185, 1);
}

.out-of-stock {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: rgba(149, 165, 166, 0.9);
  color: white;
  padding: 10px;
  text-align: center;
  font-weight: 600;
}

.product-info {
  padding: 12px;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.product-category {
  font-size: 11px;
  color: #999;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 4px;
}

.product-name {
  font-size: 14px;
  font-weight: 600;
  margin: 0 0 8px 0;
  line-height: 1.3;
  flex-grow: 1;
}

.product-name a {
  color: #333;
  text-decoration: none;
  transition: color 0.3s;
}

.product-name a:hover {
  color: #3498db;
}

.product-rating {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 8px;
  font-size: 12px;
}

.stars {
  color: #f39c12;
  letter-spacing: 0px;
}

.rating-text {
  color: #999;
}

.product-description {
  font-size: 12px;
  color: #666;
  margin: 0 0 8px 0;
  line-height: 1.4;
}

.product-price {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.original-price {
  font-size: 12px;
  color: #999;
  text-decoration: line-through;
}

.current-price {
  font-size: 18px;
  font-weight: 700;
  color: #e74c3c;
}

.stock-status {
  font-size: 12px;
}

.in-stock {
  color: #27ae60;
}

@media (max-width: 480px) {
  .product-name {
    font-size: 13px;
  }

  .current-price {
    font-size: 16px;
  }
}
</style>
