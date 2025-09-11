<template>
  <div class="flash-sale-management">
    <h1 class="page-title">Quản lý Flash Sale</h1>

    <div class="timer-management card-style">
      <h3 class="card-title">Cài đặt Thời gian Flash Sale</h3>
      <div class="time-inputs">
        <div class="form-group">
          <label for="startTime">Thời gian bắt đầu:</label>
          <input type="datetime-local" id="startTime" v-model="startTime" class="form-control" />
        </div>
        <div class="form-group">
          <label for="endTime">Thời gian kết thúc:</label>
          <input type="datetime-local" id="endTime" v-model="endTime" class="form-control" />
        </div>
      </div>
      <div class="d-flex justify-content-end mt-3">
        <button class="btn btn-save" @click="saveTime">Lưu thời gian</button>
      </div>
    </div>

    <hr class="divider" />

    <div class="product-management card-style">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h3 class="card-title">Sản phẩm đang Flash Sale</h3>
        <button class="btn btn-add-product" @click="showModal = true">
          <i class="fas fa-plus-circle me-2"></i> Thêm sản phẩm
        </button>
      </div>

      <div v-if="products.length > 0" class="product-list-table">
        <table class="table">
          <thead>
            <tr>
              <th>Hình ảnh</th>
              <th>Tên sản phẩm</th>
              <th>Giá gốc</th>
              <th>Giá Flash Sale</th>
              <th>Đã bán</th>
              <th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="product in products" :key="product.id">
              <td><img :src="product.image" :alt="product.name" class="product-thumb" /></td>
              <td>{{ product.name }}</td>
              <td>{{ formatPrice(product.originalPrice) }}</td>
              <td>{{ formatPrice(product.flashSalePrice) }}</td>
              <td>
                <div class="progress-info">
                  <div class="progress-bar-container">
                    <div class="progress-bar" :style="{ width: getSoldPercentage(product) + '%' }"></div>
                  </div>
                  <span class="sold-text">Đã bán: {{ product.soldCount }} / {{ product.totalQuantity }}</span>
                </div>
              </td>
              <td class="action-buttons">
                <button @click="editProduct(product)" class="btn btn-edit"><i class="fas fa-edit"></i></button>
                <button @click="deleteProduct(product.id)" class="btn btn-delete"><i class="fas fa-trash-alt"></i></button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p v-else class="no-products">Chưa có sản phẩm nào trong Flash Sale.</p>
    </div>

    <ProductSelectionModal
      :show="showModal"
      :available-products="availableProducts"
      @close="showModal = false"
      @select-product="addSelectedProduct"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import ProductSelectionModal from '../components/ProductSelectionModal.vue';

// Giả lập dữ liệu
const products = ref([]);
const availableProducts = ref([
  { id: 1, name: 'Kem chống nắng Cocoon', originalPrice: 200000, image: 'https://via.placeholder.com/200' },
  { id: 2, name: 'Sữa rửa mặt Cetaphil', originalPrice: 350000, image: 'https://via.placeholder.com/200' },
  { id: 3, name: 'Son môi Dasique', originalPrice: 150000, image: 'https://via.placeholder.com/200' },
  { id: 4, name: 'Serum The Ordinary', originalPrice: 500000, image: 'https://via.placeholder.com/200' },
  { id: 5, name: 'Dầu tẩy trang Glorie', originalPrice: 220000, image: 'https://via.placeholder.com/200' },
  { id: 6, name: 'Mặt nạ giấy', originalPrice: 90000, image: 'https://via.placeholder.com/200' },
]);

const showModal = ref(false);
const startTime = ref('');
const endTime = ref('');

// Các hàm xử lý
const getSoldPercentage = (product) => {
  if (product.totalQuantity === 0) return 0;
  return (product.soldCount / product.totalQuantity) * 100;
};

const formatPrice = (price) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
};

const addSelectedProduct = (selectedProduct) => {
  if (selectedProduct) {
    const newProduct = {
      ...selectedProduct,
      flashSalePrice: selectedProduct.originalPrice * 0.7,
      totalQuantity: 50,
      soldCount: 0,
    };
    products.value.push(newProduct);
  }
  showModal.value = false;
};

const deleteProduct = (id) => {
  products.value = products.value.filter(p => p.id !== id);
};

const editProduct = (product) => {
  console.log('Sửa sản phẩm:', product);
  // Logic chỉnh sửa sản phẩm
};

const saveTime = () => {
  console.log('Thời gian bắt đầu:', startTime.value);
  console.log('Thời gian kết thúc:', endTime.value);
  // Logic lưu thời gian vào database
};

onMounted(() => {
  // Có thể fetch dữ liệu từ API tại đây
});
</script>

<style scoped>
.flash-sale-management {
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
  padding-bottom: 10px;
  border-bottom: 2px solid #f06292;
}

.card-style {
  background-color: #fff;
  padding: 25px;
  border-radius: 12px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
  margin-bottom: 25px;
}

.card-title {
  font-size: 1.5rem;
  color: #c2185b;
  font-weight: 600;
  margin-bottom: 20px;
  border-bottom: 2px solid #f06292; /* Màu hồng nhạt hơn */
  padding-bottom: 10px;
}

.time-inputs {
  display: flex;
  gap: 20px;
  align-items: center;
}

.form-group {
  flex: 1;
}

.form-group label {
  display: block;
  font-weight: 500;
  margin-bottom: 8px;
  color: #555;
}

.form-control {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #f06292;
  border-radius: 8px;
  background-color: #fff;
  transition: border-color 0.2s ease-in-out;
}

.form-control:focus {
  outline: none;
  border-color: #d84379;
  box-shadow: 0 0 0 0.25rem rgba(240, 98, 146, 0.25);
}

.btn {
  padding: 10px 20px;
  border: none;
  border-radius: 20px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 600;
  text-transform: uppercase;
  transition: all 0.2s ease;
}

.btn-add-product {
  background-color: #c2185b;
  color: white;
}

.btn-add-product:hover {
  background-color: #a1154c;
  transform: translateY(-2px);
}

.btn-save {
  background-color: #f06292;
  color: white;
}

.btn-save:hover {
  background-color: #d84379;
}

.divider {
  border: 0;
  height: 2px;
  background: linear-gradient(to right, #c2185b, #f06292);
  margin: 40px 0;
}

.product-list-table {
  overflow-x: auto;
}

.table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0 10px; /* Thêm khoảng cách giữa các hàng */
}

.table th, .table td {
  padding: 15px;
  text-align: left;
  vertical-align: middle;
  border: none; /* Xóa viền cũ */
}

.table thead tr th {
  background-color: #f8f9fa;
  font-weight: 700;
  color: #495057;
  border-bottom: 2px solid #e0e0e0;
}

.table tbody tr {
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  transition: all 0.2s ease;
}

.table tbody tr:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.product-thumb {
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: 8px;
  border: 1px solid #eee;
}

.progress-info {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.progress-bar-container {
  width: 100px;
  height: 8px;
  background-color: #fce4ec;
  border-radius: 4px;
}

.progress-bar {
  height: 100%;
  background-color: #c2185b;
  border-radius: 4px;
  transition: width 0.5s ease-in-out;
}

.sold-text {
  font-size: 0.85rem;
  color: #777;
  margin-top: 5px;
}

.action-buttons {
  white-space: nowrap;
}

.action-buttons .btn {
  width: 40px;
  height: 40px;
  padding: 0;
  border-radius: 50%;
  display: inline-flex;
  justify-content: center;
  align-items: center;
}

.btn-edit {
  background-color: #fbc02d;
  color: white;
  margin-right: 8px;
}
.btn-edit:hover {
  background-color: #f9a825;
}

.btn-delete {
  background-color: #e53935;
  color: white;
}
.btn-delete:hover {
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