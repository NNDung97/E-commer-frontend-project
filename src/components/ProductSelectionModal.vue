<template>
  <div class="modal-overlay" v-if="show" @click.self="closeModal">
    <div class="modal-content">
      <div class="modal-header">
        <h3>Chọn sản phẩm để thêm vào Flash Sale</h3>
        <button class="close-btn" @click="closeModal">&times;</button>
      </div>
      <div class="modal-body">
        <div class="search-box">
          <input type="text" v-model="searchTerm" placeholder="Tìm kiếm sản phẩm..." />
        </div>
        
        <div class="available-product-list">
          <div v-for="product in filteredProducts" :key="product.id" class="available-product-card" @click="selectProduct(product)">
            <img :src="product.image" :alt="product.name" class="product-image" />
            <div class="product-details">
              <h4>{{ product.name }}</h4>
              <span class="price">{{ formatPrice(product.originalPrice) }}</span>
            </div>
          </div>
          <p v-if="filteredProducts.length === 0" class="no-results">Không tìm thấy sản phẩm nào.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

const props = defineProps({
  show: {
    type: Boolean,
    required: true
  },
  availableProducts: {
    type: Array,
    required: true
  }
});

const emit = defineEmits(['close', 'select-product']);

const searchTerm = ref('');

// Lọc sản phẩm dựa trên từ khóa tìm kiếm
const filteredProducts = computed(() => {
  if (!searchTerm.value) {
    return props.availableProducts;
  }
  const term = searchTerm.value.toLowerCase();
  return props.availableProducts.filter(product =>
    product.name.toLowerCase().includes(term)
  );
});

const closeModal = () => {
  emit('close');
};

const selectProduct = (product) => {
  emit('select-product', product);
  searchTerm.value = ''; // Reset tìm kiếm
};

const formatPrice = (price) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
};
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}
.modal-content {
  background-color: white;
  padding: 20px;
  border-radius: 10px;
  width: 90%;
  max-width: 600px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
  max-height: 80vh; /* Giới hạn chiều cao tổng thể của modal */
  display: flex;
  flex-direction: column;
}
.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #ddd;
  padding-bottom: 10px;
  margin-bottom: 15px;
}
.modal-header h3 {
  margin: 0;
  font-size: 1.5rem;
  color: #e53935;
}
.close-btn {
  background: none;
  border: none;
  font-size: 2rem;
  cursor: pointer;
  color: #999;
}
.modal-body {
  /* Thêm thuộc tính này để nội dung cuộn khi cần */
  overflow-y: auto;
  flex-grow: 1;
  padding: 0; /* Đảm bảo không có padding thừa gây tràn */
}
.search-box {
  margin-bottom: 15px;
  position: sticky; /* Giữ khung tìm kiếm luôn ở trên cùng */
  top: 0;
  background-color: white;
  z-index: 1;
  padding: 5px;
}
.search-box input {
  width: 100%;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 5px;
}
.available-product-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.available-product-card {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 10px;
  border: 1px solid #eee;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.2s ease;
}
.available-product-card:hover {
  background-color: #f0f0f0;
}
.product-image {
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: 5px;
}
.product-details {
  flex-grow: 1;
}
.product-details h4 {
  margin: 0;
  font-size: 1rem;
  font-weight: bold;
}
.price {
  color: #e53935;
  font-weight: bold;
}
.no-results {
  text-align: center;
  color: #777;
  margin-top: 20px;
}
</style>