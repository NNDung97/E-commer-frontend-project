<template>
  <div class="notification-management-page">
    <h1 class="page-title">Quản lý Thông báo</h1>

    <div class="actions-section card-style">
      <div class="search-box">
        <input 
          v-model="search" 
          type="text" 
          class="form-control"
          placeholder="Tìm kiếm thông báo..." 
          @keyup.enter="onSearch"
        />
        <i class="fas fa-search search-icon"></i>
      </div>
      <button class="btn btn-add-new" @click="openModal(null)">
        <i class="fas fa-plus-circle me-2"></i> Thêm mới
      </button>
    </div>

    <div class="table-responsive card-style mt-4">
      <table class="table table-hover table-striped">
        <thead>
          <tr>
            <th>#</th>
            <th>Tiêu đề</th>
            <th>Nội dung</th>
            <th>Ngày tạo</th>
            <th>Trạng thái</th>
            <th class="text-center">Hành động</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="isLoading">
            <td colspan="6" class="text-center text-muted">Đang tải...</td>
          </tr>
          <template v-else>
            <tr v-for="(notification, index) in paginatedNotifications" :key="notification.id">
              <td>{{ (page - 1) * limit + index + 1 }}</td>
              <td>{{ notification.title }}</td>
              <td>{{ notification.content.length > 50 ? notification.content.substring(0, 50) + '...' : notification.content }}</td>
              <td>{{ formatDate(notification.created_at) }}</td>
              <td>
                <span class="badge" :class="notification.isactive ? 'active' : 'inactive'">
                  {{ notification.isactive ? 'Kích hoạt' : 'Chưa kích hoạt' }}
                </span>
              </td>
              <td class="action-buttons">
                <button class="btn btn-sm btn-edit" @click="openModal(notification)">
                  <i class="fas fa-pen-to-square"></i>
                </button>
                <button class="btn btn-sm btn-delete" @click="confirmDelete(notification.id)">
                  <i class="fas fa-trash-alt"></i>
                </button>
              </td>
            </tr>
            <tr v-if="paginatedNotifications.length === 0 && !isLoading">
              <td colspan="6" class="text-center text-muted">Không có thông báo nào.</td>
            </tr>
          </template>
        </tbody>
      </table>
    </div>

    <Pagination 
      :current-page="page" 
      :total="total" 
      :limit="limit" 
      @update:page="handlePageChange"
    />

    <div class="modal fade" id="notificationModal" tabindex="-1" aria-hidden="true">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">{{ isEdit ? 'Sửa Thông báo' : 'Thêm Thông báo mới' }}</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <form @submit.prevent="saveNotification">
              <div class="mb-3">
                <label class="form-label">Tiêu đề</label>
                <input v-model="form.title" type="text" class="form-control" required />
              </div>
              <div class="mb-3">
                <label class="form-label">Nội dung</label>
                <textarea v-model="form.content" class="form-control" rows="4" required></textarea>
              </div>
              <div class="row g-3">
                <div class="col-md-6">
                  <label class="form-label">Loại</label>
                  <select v-model="form.type" class="form-select">
                    <option value="general">Chung</option>
                    <option value="promotion">Khuyến mãi</option>
                    <option value="alert">Cảnh báo</option>
                  </select>
                </div>
                <div class="col-md-6">
                  <label class="form-label">Trạng thái kích hoạt</label>
                  <select v-model="form.isactive" class="form-select">
                    <option :value="true">Kích hoạt</option>
                    <option :value="false">Chưa kích hoạt</option>
                  </select>
                </div>
              </div>
              <div class="mt-4 d-flex justify-content-end gap-2">
                <button type="button" class="btn btn-cancel" data-bs-dismiss="modal">Đóng</button>
                <button type="submit" class="btn btn-save">{{ isEdit ? 'Cập nhật' : 'Tạo' }}</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { Modal } from 'bootstrap';
import { formatDate } from '../utils/dateconvert';
import Pagination from '../components/Pagination.vue';

// Dữ liệu giả
const MOCK_NOTIFICATIONS = [
  { id: 1, title: 'Thông báo bảo trì hệ thống', content: 'Hệ thống sẽ tạm ngừng hoạt động để bảo trì.', type: 'alert', isactive: true, created_at: '2025-12-18T10:00:00Z' },
  { id: 2, title: 'Khuyến mãi Giáng Sinh', content: 'Giảm giá 50% toàn bộ sản phẩm.', type: 'promotion', isactive: true, created_at: '2025-12-15T08:00:00Z' },
  { id: 3, title: 'Tuyển dụng nhân viên mới', content: 'Chúng tôi đang tìm kiếm các vị trí nhân viên bán hàng.', type: 'general', isactive: true, created_at: '2025-12-10T14:30:00Z' },
  { id: 4, title: 'Thông báo cập nhật chính sách', content: 'Chính sách đổi trả sản phẩm đã được cập nhật.', type: 'general', isactive: false, created_at: '2025-12-05T09:00:00Z' },
  { id: 5, title: 'Flash Sale Cuối Năm', content: 'Đón Flash Sale Cuối Năm với hàng ngàn ưu đãi hấp dẫn.', type: 'promotion', isactive: true, created_at: '2025-11-28T16:00:00Z' },
  { id: 6, title: 'Hệ thống đã hoạt động trở lại', content: 'Hệ thống đã hoàn tất bảo trì và hoạt động bình thường.', type: 'alert', isactive: true, created_at: '2025-11-25T11:00:00Z' },
  { id: 7, title: 'Mừng sinh nhật thành lập cửa hàng', content: 'Giảm giá đặc biệt mừng sinh nhật cửa hàng.', type: 'promotion', isactive: false, created_at: '2025-11-20T17:00:00Z' },
  { id: 8, title: 'Cảnh báo lừa đảo qua email', content: 'Khách hàng vui lòng cẩn trọng với các email lừa đảo.', type: 'alert', isactive: true, created_at: '2025-11-15T09:30:00Z' },
  { id: 9, title: 'Giới thiệu sản phẩm mới', content: 'Ra mắt dòng sản phẩm chăm sóc da mới nhất.', type: 'general', isactive: true, created_at: '2025-11-10T10:00:00Z' },
  { id: 10, title: 'Thông báo vận chuyển', content: 'Đơn hàng #12345 đã được giao cho đơn vị vận chuyển.', type: 'general', isactive: true, created_at: '2025-11-05T15:00:00Z' },
];

const allNotifications = ref([]); // Nơi lưu trữ toàn bộ dữ liệu (đã lọc)
const isLoading = ref(true);
const search = ref('');
const page = ref(1);
const limit = ref(10);
const form = ref({
  id: null,
  title: '',
  content: '',
  type: 'general',
  isactive: true,
});
const isEdit = ref(false);

let notificationModal = null;

onMounted(async () => {
  await fetchData();
  const modalEl = document.getElementById('notificationModal');
  if (modalEl) notificationModal = new Modal(modalEl);
});

// ✅ Tối ưu: Sử dụng một hàm duy nhất để fetch và filter data
const fetchData = async () => {
  isLoading.value = true;
  await new Promise(resolve => setTimeout(resolve, 500)); // Giả lập độ trễ

  let filtered = MOCK_NOTIFICATIONS;
  if (search.value) {
    const searchTerm = search.value.toLowerCase();
    filtered = MOCK_NOTIFICATIONS.filter(notif => 
      notif.title.toLowerCase().includes(searchTerm) ||
      notif.content.toLowerCase().includes(searchTerm)
    );
  }
  allNotifications.value = filtered;
  isLoading.value = false;
};

// ✅ Tối ưu: Dùng `computed` để xử lý phân trang
const total = computed(() => allNotifications.value.length);
const paginatedNotifications = computed(() => {
  const startIndex = (page.value - 1) * limit.value;
  return allNotifications.value.slice(startIndex, startIndex + limit.value);
});

const handlePageChange = (p) => {
  page.value = p;
  // Không cần gọi lại API vì dữ liệu đã có sẵn trong allNotifications
};

const onSearch = async () => {
  page.value = 1; // Reset về trang 1 khi tìm kiếm
  await fetchData();
};

const openModal = (notification = null) => {
  isEdit.value = !!notification;
  form.value = notification ? { ...notification } : {
    id: null,
    title: '',
    content: '',
    type: 'general',
    isactive: true,
  };
  notificationModal.show();
};

const saveNotification = async () => {
  if (isEdit.value) {
    const index = MOCK_NOTIFICATIONS.findIndex(n => n.id === form.value.id);
    if (index !== -1) {
      Object.assign(MOCK_NOTIFICATIONS[index], form.value);
    }
  } else {
    const newId = Math.max(...MOCK_NOTIFICATIONS.map(n => n.id)) + 1;
    MOCK_NOTIFICATIONS.push({ ...form.value, id: newId, created_at: new Date().toISOString() });
  }
  await fetchData(); // Cập nhật lại danh sách hiển thị
  notificationModal.hide();
  alert(`Thông báo đã được ${isEdit.value ? 'cập nhật' : 'tạo'} thành công!`);
};

const confirmDelete = async (id) => {
  if (confirm('Bạn có chắc chắn muốn xóa thông báo này không?')) {
    const index = MOCK_NOTIFICATIONS.findIndex(n => n.id === id);
    if (index !== -1) {
      MOCK_NOTIFICATIONS.splice(index, 1);
    }
    await fetchData(); // Cập nhật lại danh sách hiển thị
    alert('Thông báo đã được xóa thành công!');
  }
};
</script>
<style scoped>
/* Các style giữ nguyên như đã cung cấp */
/* ... */
</style>
<style scoped>
/* Import các style chung từ trang quản lý khách hàng */
/* (Bạn có thể sao chép và chỉnh sửa các style .page-title, .card-style, .btn, .form-control, .form-select, ... từ file UserManagement.vue) */

.notification-management-page {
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

.actions-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
}
/* Thêm responsive cho thanh công cụ */
@media (max-width: 768px) {
  .actions-section {
    flex-direction: column;
    align-items: stretch;
    gap: 15px;
  }
  .search-box {
    width: 100%;
  }
  .btn-add-new {
    width: 100%;
  }
}

.search-box {
  position: relative;
  flex-grow: 1;
}

.form-control {
  border: 1px solid #f06292;
  border-radius: 25px;
  padding: 12px 40px 12px 18px;
  transition: all 0.2s ease-in-out;
}
.form-control:focus {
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
.btn-add-new {
  background-color: #f06292;
  color: white;
  white-space: nowrap;
}
.btn-add-new:hover {
  background-color: #d84379;
  transform: translateY(-2px);
}

.table {
  width: 100%;
  border-collapse: collapse;
}

.table thead th {
  background-color: #f8bbd0;
  color: #c2185b;
  border-bottom: 2px solid #f06292;
  padding: 15px;
  text-align: left;
}

.table tbody td {
  padding: 15px;
  border-bottom: 1px solid #fce4ec;
  vertical-align: middle;
}

.table tbody tr:hover {
  background-color: #fcf1f5;
}

.badge {
  padding: 5px 10px;
  border-radius: 12px;
  font-weight: bold;
}

.badge.active {
  background-color: #a5d6a7;
  color: #2e7d32;
}

.badge.inactive {
  background-color: #b0bec5;
  color: #455a64;
}

.action-buttons {
  display: flex;
  justify-content: center;
  gap: 8px;
}

.btn-edit, .btn-delete {
  padding: 8px 12px;
  font-size: 0.875rem;
  color: white;
  border-radius: 8px;
}

.btn-edit {
  background-color: #fbc02d;
}

.btn-edit:hover {
  background-color: #f9a825;
}

.btn-delete {
  background-color: #e53935;
}

.btn-delete:hover {
  background-color: #d32f2f;
}

/* Modal Styling */
.modal-header {
  background-color: #fce4ec;
  border-bottom: 1px solid #f06292;
  border-top-left-radius: 12px;
  border-top-right-radius: 12px;
}

.modal-title {
  font-weight: 600;
  color: #c2185b;
}

.modal-content {
  border-radius: 12px;
}
.btn-save {
  background-color: #f06292;
  color: white;
}
.btn-save:hover {
  background-color: #d84379;
}
.btn-cancel {
  background-color: #e0e0e0;
  color: #495057;
}
.btn-cancel:hover {
  background-color: #bdbdbd;
}
</style>