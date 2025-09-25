<template>
  <div class="flash-sale-management">
    <h1 class="page-title">Quản lý Flash Sale</h1>

    <div class="flash-sale-sessions card-style">
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h3 class="card-title">Danh sách các đợt Flash Sale</h3>
        <button class="btn btn-add-session" @click="openSessionModal(null)">
          <i class="fas fa-plus-circle me-2"></i> Thêm đợt mới
        </button>
      </div>
      <table class="table table-hover">
        <thead>
          <tr>
            <th>Tên đợt</th>
            <th>Thời gian bắt đầu</th>
            <th>Thời gian kết thúc</th>
            <th>Trạng thái</th>
            <th class="text-center">Hành động</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="session in flashSales" :key="session.id" @click="selectFlashSale(session)"
            :class="{ 'active-row': selectedFlashSale && selectedFlashSale.id === session.id }">
            <td>{{ session.name }}</td>
            <td>{{ formatDateTime(session.start_time) }}</td>
            <td>{{ formatDateTime(session.end_time) }}</td>
            <td><span class="badge" :class="getSaleStatusClass(session)">{{ getSaleStatusText(session) }}</span></td>
            <td class="text-center">
              <button class="btn btn-sm btn-edit me-2" @click.stop="openSessionModal(session)"><i
                  class="fas fa-edit"></i></button>
              <button class="btn btn-sm btn-delete" @click.stop="deleteSession(session.id)"><i
                  class="fas fa-trash-alt"></i></button>
            </td>
          </tr>
        </tbody>
      </table>
      <Pagination :current-page="page" :total="total" :limit="limit"
        @update:page="p => { page = p; loadFlashSales(); }" />
    </div>

    <div v-if="selectedFlashSale">
      <hr class="divider" />
      <div class="product-management card-style">
        <div class="d-flex justify-content-between align-items-center mb-4">
          <h3 class="card-title">Sản phẩm trong đợt: "{{ selectedFlashSale.name }}"</h3>
          <div class="btn-group">
            <button class="btn btn-view-orders me-2" @click="viewOrders(selectedFlashSale.id)">
              <i class="fas fa-shopping-cart me-2"></i> Xem đơn hàng
            </button>
            <button class="btn btn-add-product" @click="showProductModal = true">
              <i class="fas fa-plus-circle me-2"></i> Thêm sản phẩm
            </button>
          </div>
        </div>

        <div v-if="selectedFlashSale.items.length > 0" class="product-list-table">
          <table class="table">
            <thead>
              <tr>
                <th>Hình ảnh</th>
                <th>Tên sản phẩm</th>
                <th>Giá gốc</th>
                <th>Giá Flash Sale</th>
                <th>Đã bán</th>
                <th class="text-center">Hành động</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="item in selectedFlashSale.items" :key="item.id">
                <td><img :src="item.product?.image" :alt="item.product?.name" class="product-thumb" /></td>
                <td>{{ item.product?.name }}</td>
                <td>{{ formatPrice(item.product?.price) }}</td>
                <td>{{ formatPrice(item.sale_price) }}</td>
                <td>
                  <div class="progress-info">
                    <div class="progress-bar-container">
                      <div class="progress-bar" :style="{ width: getSoldPercentage(item) + '%' }"></div>
                    </div>
                    <span class="sold-text">Đã bán: {{ item.soldCount ?? 0 }} / {{ item.stock }}</span>
                  </div>
                </td>
                <td class="action-buttons">
                  <button @click.stop="showProductEditModal = true; productToEdit = item" class="btn btn-edit"><i class="fas fa-edit"></i></button>
                  <button @click.stop="deleteProduct(item.id)" class="btn btn-delete"><i
                      class="fas fa-trash-alt"></i></button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p v-else class="no-products">Chưa có sản phẩm nào trong đợt Flash Sale này.</p>
      </div>
    </div>
    <p v-else class="no-selection-message">Vui lòng chọn một đợt Flash Sale để quản lý sản phẩm.</p>

    <FlashSaleSessionModal :show="showSessionModal" :session-data="editingSession" @close="closeSessionModal"
      @save="saveSession" />

    <ProductSelectionModal :show="showProductModal" :available-products="availableProducts"
      @close="showProductModal = false" @select-product="addSelectedProduct" />
    <ProductEditFlashSaleModal :show="showProductEditModal" :product="productToEdit" @close="showProductEditModal = false"
      @save="editProduct" />

    <OrderListModal :show="showOrderModal" :orders="selectedFlashSaleOrders" @close="showOrderModal = false" />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import ProductSelectionModal from '../components/ProductSelectionModal.vue';
import FlashSaleSessionModal from '../components/FlashSaleSessionModal.vue';
import OrderListModal from '../components/OrderListModal.vue';
import ProductEditFlashSaleModal from '../components/ProductEditFlashSaleModal.vue';
import { useFlashSaleStore } from '../store/flashsale';
import { useProductsStore } from '../store/products';
import Pagination from '../components/Pagination.vue';
import { formatDate } from '../utils/dateconvert';

const MOCK_ORDERS = [
  { id: 101, flashSaleId: 1, customerName: 'Nguyễn Văn A', totalAmount: 200000, status: 'Đã thanh toán', orderDate: '2025-12-24T11:00:00Z' },
  { id: 102, flashSaleId: 1, customerName: 'Trần Thị B', totalAmount: 175000, status: 'Đã thanh toán', orderDate: '2025-12-24T11:05:00Z' },
  { id: 103, flashSaleId: 2, customerName: 'Lê Văn C', totalAmount: 75000, status: 'Chờ thanh toán', orderDate: '2026-01-01T09:00:00Z' }
];

// --- Trạng thái ---
const useFlashSale = useFlashSaleStore();
const useProducts = useProductsStore();
const flashSales = ref([]);
const availableProducts = ref([]);
const selectedFlashSale = ref(null);
const showProductModal = ref(false);
const showSessionModal = ref(false);
const showOrderModal = ref(false);
const showProductEditModal = ref(false);
const editingSession = ref(null);
const selectedFlashSaleOrders = ref([]);

const total = ref(0);
const page = ref(1);
const limit = ref(5);
const sortBy = ref("id");
const sortDir = ref("asc");

// --- Hàm xử lý chính ---
onMounted(async () => {
  try {
    await loadFlashSales();
    const products = await useProducts.getAllProducts();
    availableProducts.value = products.products;
  } catch (error) {
    console.error('Lỗi khi lấy danh sách Flash Sale:', error);
  }
  // flashSales.value = MOCK_FLASH_SALES;
});

const loadFlashSales = async () => {
  try {
    const response = await useFlashSale.getAllFlashSales({
      page: page.value,
      limit: limit.value,
      sortBy: sortBy.value,
      sortDir: sortDir.value
    });
    flashSales.value = response.data;
    total.value = response.total;
    console.log(response);

  } catch (error) {
    console.error('Lỗi khi lấy danh sách Flash Sale:', error);
  }
};

const validateSale = (newSale, sales) => {
  const newStart = new Date(newSale.start_time);
  const newEnd = new Date(newSale.end_time);

  return sales.some(sale => {
    const start = new Date(sale.start_time);
    const end = new Date(sale.end_time);
    return newStart < end && newEnd > start;
  });
}

const selectFlashSale = (session) => {
  selectedFlashSale.value = session;
};

// Quản lý Modal Đợt Flash Sale
const openSessionModal = (session = null) => {
  editingSession.value = session ? { ...session } : null;
  showSessionModal.value = true;
};
const closeSessionModal = () => {
  showSessionModal.value = false;
  editingSession.value = null;
};
const saveSession = async (session) => {
  const start = formatDate(session.start_time);
  const end = formatDate(session.end_time);
  console.log(start, end);

  if (!session) return;
  if (start >= end) {
    alert("Thời gian bắt đầu phải trước thời gian kết thúc.");
    return;
  }
  if (!session.name || session.name.trim() === '') {
    alert('Tên đợt Flash Sale không được để trống.');
    return;
  }
  if (validateSale(session, flashSales.value.filter(s => s.id !== session.id))) {
    alert('Thời gian đợt Flash Sale bị trùng với đợt khác. Vui lòng chọn thời gian khác.');
    return;
  }
  if (session.id) {
    const index = flashSales.value.findIndex(s => s.id === session.id);
    if (index !== -1) {
      // flashSales.value[index] = session;
      try {
        const { id, ...body } = session;
        const updatedFlashSale = await useFlashSale.updateFlashSale(id, body);
        flashSales.value[index] = updatedFlashSale;
      } catch (error) {
        console.error('Lỗi khi cập nhật Flash Sale:', error);
      }
    }
  } else {
    // const newId = Math.max(...flashSales.value.map(s => s.id), 0) + 1;
    // flashSales.value.push({ ...session, id: newId, items: [] });
    try {
      const newFlashSale = await useFlashSale.createFlashSale(session);
      // flashSales.value.push(newFlashSale);
    } catch (error) {
      console.error('Lỗi khi tạo Flash Sale:', error);
    }
  }
  closeSessionModal();
};
const deleteSession = async (id) => {
  if (confirm('Bạn có chắc chắn muốn xóa đợt Flash Sale này không?')) {
    // flashSales.value = flashSales.value.filter(s => s.id !== id);
    try {
      await useFlashSale.deleteFlashSale(id);
      flashSales.value = flashSales.value.filter(s => s.id !== id);
    } catch (error) {
      console.error('Lỗi khi xóa Flash Sale:', error);
    }
    if (selectedFlashSale.value && selectedFlashSale.value.id === id) {
      selectedFlashSale.value = null;
    }
  }
};

// Quản lý Sản phẩm
const addSelectedProduct = async (product) => {
  console.log('Thêm sản phẩm:', product);

  if (selectedFlashSale.value) {
    const isExist = selectedFlashSale.value.items.some(p => p.id === product.id);
    if (!isExist) {
      try {
        const newItem = {
          product_id: product.id,
          sale_price: product.salePrice,
          stock: product.quantity
        };
        const addedProduct = await useFlashSale.addFlashSaleProduct(selectedFlashSale.value.id, newItem);
        console.log(selectedFlashSale.value.items);

        selectedFlashSale.value.items.push(addedProduct);
      } catch (error) {
        console.error('Lỗi khi thêm sản phẩm vào Flash Sale:', error);
      }
    } else {
      alert('Sản phẩm này đã có trong danh sách Flash Sale.');
    }
  }
  showProductModal.value = false;
};
const deleteProduct = async (id) => {
  if (selectedFlashSale.value) {
    if (confirm('Bạn có chắc chắn muốn xóa sản phẩm này khỏi đợt Flash Sale không?')) {
      try {
        await useFlashSale.deleteFlashSaleProduct(id);
        selectedFlashSale.value.items = selectedFlashSale.value.items.filter(p => p.id !== id);
      } catch (error) {

      }
    }
  }
};
const editProduct = async (product) => {
  console.log('Sửa sản phẩm:', product);
  const res = await useFlashSale.updateFlashSaleProduct(product.id, {
    sale_price: product.salePrice,
    stock: product.quantity
  });
  console.log(res);
  const index = selectedFlashSale.value.items.findIndex(i => i.id === product.id);
  if (index !== -1) {
    selectedFlashSale.value.items[index] = { ...selectedFlashSale.value.items[index], ...res };
  }
};

// Quản lý Đơn hàng
const viewOrders = (flashSaleId) => {
  selectedFlashSaleOrders.value = MOCK_ORDERS.filter(o => o.flashSaleId === flashSaleId);
  showOrderModal.value = true;
};

// --- Hàm hỗ trợ ---
const formatDateTime = (datetime) => {
  if (!datetime) return '';
  const date = new Date(datetime);
  return date.toLocaleDateString('vi-VN') + ' ' + date.toLocaleTimeString('vi-VN');
};
const formatPrice = (price) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
};
const getSoldPercentage = (product) => {
  if (product.stock === 0) return 0;
  return (product.soldCount ?? 0 / product.stock) * 100;
};
const getSaleStatusText = (session) => {
  const now = new Date();
  const start = new Date(session.start_time);
  const end = new Date(session.end_time);
  if (now < start) return 'Sắp diễn ra';
  if (now > end) return 'Đã kết thúc';
  return 'Đang diễn ra';
};
const getSaleStatusClass = (session) => {
  const now = new Date();
  const start = new Date(session.start_time);
  const end = new Date(session.end_time);
  if (now < start) return 'badge-upcoming';
  if (now > end) return 'badge-ended';
  return 'badge-active';
};
</script>

<style scoped>
/* Các style giữ nguyên như đã cung cấp */
.flash-sale-management {
  max-width: 1200px;
  margin: 0 auto;
  padding: 30px;
  background-color: #fce4ec;
  border-radius: 12px;
  font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
}

.page-title {
  text-align: center;
  color: #c2185b;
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
  border-bottom: 2px solid #f06292;
  padding-bottom: 10px;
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

.btn-add-session {
  background-color: #c2185b;
  color: white;
}

.btn-add-session:hover {
  background-color: #a1154c;
}

.btn-add-product {
  background-color: #f06292;
  color: white;
}

.btn-add-product:hover {
  background-color: #d84379;
}

.btn-view-orders {
  background-color: #388e3c;
  color: white;
  border-radius: 20px;
  font-weight: 600;
  padding: 10px 20px;
}

.btn-view-orders:hover {
  background-color: #2e7d32;
  transform: translateY(-2px);
}

.divider {
  border: 0;
  height: 2px;
  background: linear-gradient(to right, #c2185b, #f06292);
  margin: 40px 0;
}

.table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0 10px;
}

.table th,
.table td {
  padding: 15px;
  text-align: left;
  vertical-align: middle;
  border: none;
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
  cursor: pointer;
}

.table tbody tr.active-row {
  background-color: #fce4ec;
  border: 1px solid #f06292;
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

.no-products,
.no-selection-message {
  text-align: center;
  color: #777;
  padding: 30px;
  border: 2px dashed #f06292;
  border-radius: 12px;
  background-color: #fff;
  font-weight: 500;
}

.badge {
  padding: 5px 10px;
  border-radius: 12px;
  font-weight: bold;
}

.badge-upcoming {
  background-color: #ffb74d;
  color: #e65100;
}

.badge-active {
  background-color: #a5d6a7;
  color: #2e7d32;
}

.badge-ended {
  background-color: #b0bec5;
  color: #455a64;
}
</style>