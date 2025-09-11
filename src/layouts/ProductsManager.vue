<template>
  <div class="product-management-page">
    <h1 class="page-title">Quản lý Sản phẩm</h1>

    <div class="product-actions card-style">
      <div class="search-box">
        <input type="text" v-model="searchTerm" placeholder="Tìm kiếm sản phẩm..." class="form-control" />
        <i class="fas fa-search search-icon"></i>
      </div>
      <button class="btn btn-add-product" @click="openModal('add')">
        <i class="fas fa-plus-circle me-2"></i> Thêm sản phẩm mới
      </button>
    </div>

    <div class="product-list-container card-style">
      <div v-if="filteredProducts.length > 0" class="table-responsive">
        <table class="product-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Ảnh sản phẩm</th>
              <th>Tên sản phẩm</th>
              <th>Giá</th>
              <th>Danh mục</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="product in filteredProducts" :key="product.id">
              <td>{{ product.id }}</td>
              <td>
                <div class="product-image-container" @click="openGallery(product.images)">
                  <img 
                    v-if="product.images && product.images.length > 0"
                    :src="product.images[0]"
                    :alt="product.name" 
                    class="product-thumb"
                  />
                  <span v-else>Không có ảnh</span>
                  <span class="image-count-badge" v-if="product.images.length > 1">+{{ product.images.length - 1 }}</span>
                </div>
              </td>
              <td class="product-name">{{ product.name }}</td>
              <td>{{ formatPrice(product.price) }}</td>
              <td>{{ product.category }}</td>
              <td class="action-buttons">
                <button class="btn btn-edit-product" @click="openModal('edit', product)"><i class="fa-solid fa-pen-to-square"></i></button>
                <button class="btn btn-delete-product" @click="deleteProduct(product.id)"><i class="fa-solid fa-trash"></i></button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p v-else class="no-products">Không tìm thấy sản phẩm nào.</p>
    </div>

    <ProductModal 
      :show="showEditModal" 
      :mode="modalMode" 
      :productData="selectedProduct"
      @close="closeEditModal" 
      @save="handleSaveProduct" 
    />

    <ImageGalleryModal
      :show="showGalleryModal"
      :images="galleryImages"
      @close="closeGallery"
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import ProductModal from './ProductModal.vue';
import ImageGalleryModal from './ImageGalleryModal.vue'; 

const products = ref([
  { 
    id: 1, 
    name: 'Sữa Rửa Mặt SVR', 
    price: 350000, 
    images: ['https://via.placeholder.com/200/A1B', 'https://via.placeholder.com/200/C2D', 'https://via.placeholder.com/200/E3F', 'https://via.placeholder.com/200/E3F'], 
    description: 'Sữa rửa mặt dành cho da nhạy cảm.', 
    category: 'Mỹ phẩm' 
  },
  { 
    id: 2, 
    name: 'Tẩy Trang L’Oréal', 
    price: 150000, 
    images: ['https://via.placeholder.com/200/E3F', 'https://via.placeholder.com/200/G4H'], 
    description: 'Nước tẩy trang sạch sâu cho mọi loại da.', 
    category: 'Mỹ phẩm' 
  },
  { 
    id: 3, 
    name: 'Son Thỏi 3CE', 
    price: 280000, 
    images: ['https://via.placeholder.com/200/I5J','https://via.placeholder.com/200/E3F'], 
    description: 'Son lì, lâu trôi, màu sắc đa dạng.', 
    category: 'Trang điểm' 
  },
]);

const showEditModal = ref(false);
const showGalleryModal = ref(false);
const modalMode = ref('add');
const selectedProduct = ref(null);
const searchTerm = ref('');
const galleryImages = ref([]);

const filteredProducts = computed(() => {
  if (!searchTerm.value) {
    return products.value;
  }
  const term = searchTerm.value.toLowerCase();
  return products.value.filter(product =>
    product.name.toLowerCase().includes(term) ||
    product.category.toLowerCase().includes(term)
  );
});

const openModal = (mode, product = null) => {
  modalMode.value = mode;
  selectedProduct.value = product ? { ...product } : null;
  showEditModal.value = true;
};

const closeEditModal = () => {
  showEditModal.value = false;
};

const openGallery = (images) => {
  galleryImages.value = images;
  showGalleryModal.value = true;
};

const closeGallery = () => {
  showGalleryModal.value = false;
  galleryImages.value = [];
};

const handleSaveProduct = (productData) => {
  if (modalMode.value === 'add') {
    const newId = products.value.length ? Math.max(...products.value.map(p => p.id)) + 1 : 1;
    products.value.push({ ...productData, id: newId });
  } else if (modalMode.value === 'edit') {
    const index = products.value.findIndex(p => p.id === productData.id);
    if (index !== -1) {
      products.value[index] = productData;
    }
  }
  closeEditModal();
};

const deleteProduct = (id) => {
  if (confirm('Bạn có chắc chắn muốn xóa sản phẩm này không?')) {
    products.value = products.value.filter(p => p.id !== id);
  }
};

const formatPrice = (price) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
};
</script>

<style scoped>
.product-management-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 30px;
  background-color: #fce4ec; /* Nền hồng nhạt */
  border-radius: 12px;
  font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
}

.page-title {
  text-align: center;
  color: #c2185b; /* Màu hồng đậm */
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 30px;
  border-bottom: 2px solid #f06292;
  padding-bottom: 10px;
}

.card-style {
  background-color: #fff;
  padding: 25px;
  border-radius: 12px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
  margin-bottom: 25px;
}

.product-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
}

.search-box {
  position: relative;
  flex-grow: 1;
}

.form-control {
  width: 100%;
  padding: 12px 40px 12px 18px;
  border: 1px solid #f06292;
  border-radius: 25px;
  font-size: 1rem;
  transition: all 0.2s ease-in-out;
}

.form-control:focus {
  outline: none;
  border-color: #d84379;
  box-shadow: 0 0 0 0.25rem rgba(240, 98, 146, 0.25);
}

.search-icon {
  position: absolute;
  right: 15px;
  top: 50%;
  transform: translateY(-50%);
  color: #c2185b;
}

.btn {
  padding: 10px 20px;
  border-radius: 20px;
  border: none;
  cursor: pointer;
  font-weight: 600;
  text-transform: uppercase;
  transition: all 0.2s ease;
}

.btn-add-product {
  background-color: #f06292;
  color: white;
  white-space: nowrap;
}

.btn-add-product:hover {
  background-color: #d84379;
  transform: translateY(-2px);
}

.product-list-container {
  overflow-x: auto;
}

.product-table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0 10px;
}

.product-table th, .product-table td {
  padding: 15px;
  text-align: left;
  vertical-align: middle;
  border: none;
}

.product-table thead tr th {
  background-color: #f8f9fa;
  font-weight: 700;
  color: #495057;
  border-bottom: 2px solid #e0e0e0;
}

.product-table tbody tr {
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  transition: all 0.2s ease;
}

.product-table tbody tr:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.product-image-container {
  position: relative;
  display: inline-block;
  cursor: pointer;
}

.product-thumb {
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: 8px;
  border: 1px solid #f06292;
  transition: transform 0.2s ease;
}

.product-thumb:hover {
  transform: scale(1.05);
}

.image-count-badge {
  position: absolute;
  bottom: 5px;
  right: 5px;
  background-color: rgba(194, 24, 91, 0.8);
  color: white;
  border-radius: 50%;
  padding: 4px 8px;
  font-size: 0.8rem;
  font-weight: bold;
  pointer-events: none;
}

.product-name {
  font-weight: 600;
  color: #333;
}

.action-buttons {
  white-space: nowrap;
}

.btn-edit-product {
  background-color: #fbc02d;
  color: white;
  padding: 8px 16px;
  margin-right: 8px;
}
.btn-edit-product:hover {
  background-color: #f9a825;
}

.btn-delete-product {
  background-color: #e53935;
  color: white;
  padding: 8px 16px;
}
.btn-delete-product:hover {
  background-color: #d32f2f;
}

.no-products {
  text-align: center;
  color: #777;
  padding: 30px;
  border: 2px dashed #f06292;
  border-radius: 12px;
  background-color: #fff;
  font-weight: 500;
}
</style>