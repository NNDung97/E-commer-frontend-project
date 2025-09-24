<template>
  <div class="modal-overlay" v-if="show" @click.self="closeModal">
    <div class="modal-content">
      <div class="modal-header">
        <h3>Chọn sản phẩm để thêm vào Flash Sale</h3>
        <button class="close-btn" @click="closeModal">&times;</button>
      </div>
      
      <div class="modal-body" v-if="!selectedProduct">
        <div class="search-box">
          <input type="text" v-model="searchTerm" placeholder="Tìm kiếm sản phẩm..." />
        </div>
        
        <div class="available-product-list">
          <div
            v-for="product in filteredProducts"
            :key="product.id"
            class="available-product-card"
            :class="{ 'is-selected': selectedProduct && selectedProduct.id === product.id }"
            @click="selectProduct(product)"
          >
            <img :src="product.image" :alt="product.name" class="product-image" />
            <div class="product-details">
              <h4>{{ product.name }}</h4>
              <span class="price">Giá gốc: {{ formatPrice(product.price) }}</span>
            </div>
          </div>
          <p v-if="filteredProducts.length === 0" class="no-results">Không tìm thấy sản phẩm nào.</p>
        </div>
      </div>
      
      <!-- Form nhập liệu riêng, chỉ hiển thị khi có sản phẩm được chọn -->
      <div class="modal-footer" v-if="selectedProduct">
        <div class="selected-product-info">
          <img :src="selectedProduct.image" :alt="selectedProduct.name" class="selected-product-image" />
          <div class="details">
            <h4>{{ selectedProduct.name }}</h4>
            <span class="price">Giá gốc: {{ formatPrice(selectedProduct.price) }}</span>
          </div>
        </div>
        <div class="form-section">
          <div class="form-group">
            <label for="salePrice">Giá Sale:</label>
            <input
              type="number"
              v-model.number="salePrice"
              class="form-control"
              :min="1"
              :max="selectedProduct.price"
            />
          </div>
          <div class="form-group">
            <label for="quantity">Số lượng:</label>
            <input
              type="number"
              v-model.number="quantity"
              class="form-control"
              :min="1"
            />
          </div>
        </div>
        <div class="button-group">
          <button class="btn-cancel" @click="cancelSelection">Hủy</button>
          <button
            class="btn-add-to-sale"
            @click="addProductToSale"
            :disabled="!salePrice || !quantity || salePrice > selectedProduct.price || salePrice <= 0"
          >
            Thêm vào Flash Sale
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue';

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
const selectedProduct = ref(null);
const salePrice = ref(null);
const quantity = ref(null);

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

// Quan sát sản phẩm được chọn để cập nhật giá trị form
watch(selectedProduct, (newProduct) => {
  if (newProduct) {
    salePrice.value = newProduct.price;
    quantity.value = 1;
  } else {
    salePrice.value = null;
    quantity.value = null;
  }
});

const closeModal = () => {
  searchTerm.value = '';
  selectedProduct.value = null;
  emit('close');
};

const selectProduct = (product) => {
  if (selectedProduct.value && selectedProduct.value.id === product.id) {
    // Nếu click lại vào sản phẩm đã chọn, hủy chọn
    selectedProduct.value = null;
  } else {
    selectedProduct.value = product;
  }
};

const addProductToSale = () => {
  if (selectedProduct.value && salePrice.value > 0 && quantity.value > 0) {
    emit('select-product', {
      ...selectedProduct.value,
      salePrice: salePrice.value,
      quantity: quantity.value
    });
    // Reset trạng thái sau khi thêm
    selectedProduct.value = null;
    closeModal();
  }
};

const cancelSelection = () => {
  selectedProduct.value = null;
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
  max-height: 80vh;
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
  color: #c2185b;
  font-weight: 600;
}
.close-btn {
  background: none;
  border: none;
  font-size: 2rem;
  cursor: pointer;
  color: #c2185b;
  transition: all 0.2s ease;
}
.close-btn:hover {
  transform: rotate(90deg);
}
.modal-body {
  overflow-y: auto;
  flex-grow: 1;
  padding: 0;
}
.search-box {
  margin-bottom: 15px;
  position: sticky;
  top: 0;
  background-color: white;
  z-index: 1;
  padding: 5px;
  border-radius: 8px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.05);
}
.search-box input {
  width: 100%;
  padding: 10px;
  border: 1px solid #fce4ec;
  border-radius: 5px;
  font-size: 1rem;
  color: #555;
  transition: all 0.2s ease;
}
.search-box input:focus {
  outline: none;
  border-color: #f06292;
  box-shadow: 0 0 0 3px rgba(240, 98, 146, 0.2);
}
.available-product-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
  padding-top: 5px;
}
.available-product-card {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px;
  border: 1px solid #fce4ec;
  border-radius: 10px;
  background-color: #fefefe;
  box-shadow: 0 2px 5px rgba(0,0,0,0.05);
  transition: all 0.2s ease;
  cursor: pointer;
}
.available-product-card:hover {
  background-color: #fce4ec;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  transform: translateY(-2px);
}
.available-product-card.is-selected {
  background-color: #ffe0b2; /* Màu cam nhạt để nổi bật sản phẩm được chọn */
  border-color: #ff9800; /* Màu cam đậm hơn */
  box-shadow: 0 4px 12px rgba(255, 152, 0, 0.3);
}
.product-image {
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: 8px;
  border: 1px solid #f0f0f0;
}
.product-details {
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.product-details h4 {
  margin: 0;
  font-size: 1rem;
  font-weight: bold;
  color: #333;
}
.price {
  color: #c2185b;
  font-weight: bold;
  font-size: 0.95rem;
}
.modal-footer {
  border-top: 1px solid #ddd;
  padding-top: 15px;
  margin-top: 15px;
  display: flex;
  flex-direction: column;
  gap: 15px;
}
.selected-product-info {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 10px;
  background-color: #fce4ec;
  border-radius: 8px;
}
.selected-product-image {
  width: 50px;
  height: 50px;
  object-fit: cover;
  border-radius: 5px;
}
.form-section {
  display: flex;
  gap: 20px;
  justify-content: center;
}
.form-group {
  display: flex;
  flex-direction: column;
}
.form-group label {
  font-size: 0.9rem;
  color: #555;
  margin-bottom: 5px;
}
.form-group input {
  width: 100px;
  padding: 6px 10px;
  border: 1px solid #f06292;
  border-radius: 5px;
  font-size: 0.9rem;
}
.button-group {
  display: flex;
  gap: 10px;
  justify-content: flex-end;
}
.btn-add-to-sale, .btn-cancel {
  padding: 10px 20px;
  border-radius: 20px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.2s ease;
}
.btn-add-to-sale {
  background-color: #c2185b;
  color: white;
  border: none;
}
.btn-add-to-sale:hover {
  background-color: #a1154c;
}
.btn-add-to-sale:disabled {
  background-color: #ddd;
  cursor: not-allowed;
}
.btn-cancel {
  background-color: #eee;
  color: #555;
  border: 1px solid #ccc;
}
.btn-cancel:hover {
  background-color: #ddd;
}
.no-results {
  text-align: center;
  color: #777;
  margin-top: 20px;
  padding: 20px;
  border: 1px dashed #f06292;
  border-radius: 8px;
  background-color: #fce4ec;
}
</style>
