<template>
  <div class="user-management-page">
    <h1 class="page-title">Quản lý Khách hàng</h1>

    <div class="product-actions card-style">
      <div class="search-box">
        <input v-model="search" type="text" class="form-control"
          placeholder="Tìm khách hàng theo tên, username, email..." @keyup.enter="onSearch()" />
        <i class="fas fa-search search-icon"></i>
      </div>
      <button class="btn btn-add-user" @click="openEditModal(null)">
        <i class="fas fa-plus-circle me-2"></i> Thêm mới
      </button>
    </div>

    <div class="user-list-grid">
      <div v-for="user in users" :key="user.id" class="user-card" @click="openDetailModal(user)">
        <div class="card-header">
          <div class="user-avatar-wrapper">
            <img v-if="user.avatar_url || user.image_link" :src="getFullImageUrl(user.avatar_url || user.image_link)"
              alt="avatar" class="user-avatar" />
            <div v-else class="user-avatar-placeholder">👤</div>
          </div>
          <div class="user-info-main">
            <h6 class="user-name">{{ user.displayname || user.username }}</h6>
            <div class="user-badges">
              <span class="badge user-role-badge">{{ user.userrole || user.role || "user" }}</span>
              <span class="badge user-status-badge" :class="user.isactive ? 'active' : 'inactive'">
                {{ user.isactive ? 'Kích hoạt' : 'Chưa kích hoạt' }}
              </span>
            </div>
          </div>
        </div>

        <div class="card-body">
          <ul class="user-details-list">
            <li><strong>Username:</strong> <span>{{ user.username || "-" }}</span></li>
            <li><strong>Email:</strong> <span>{{ user.useremail || user.email || "-" }}</span></li>
            <li><strong>Phone:</strong> <span>{{ user.phonenumber || user.phone || "-" }}</span></li>
            <li><strong>Ngày tạo:</strong> <span>{{ formatDate(user.created_at || user.createdAt) }}</span></li>
          </ul>
        </div>

        <div class="card-footer">
          <button class="btn btn-sm btn-edit-product" @click.stop="openEditModal(user)">
            <i class="fas fa-pen-to-square me-1"></i> Sửa
          </button>
          <button class="btn btn-sm btn-delete-product" @click.stop="deleteUser(user.id)">
            <i class="fas fa-trash-alt me-1"></i> Xóa
          </button>
        </div>
      </div>
    </div>

    <div v-if="users.length === 0" class="no-users-message">
      Không có khách hàng nào phù hợp
    </div>

    <Pagination :current-page="page" :total="total" :limit="limit" @update:page="p => { page = p; loadUsers(); }" />

    <div class="modal fade" id="userModal" tabindex="-1" aria-hidden="true">
      <div class="modal-dialog modal-lg">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">{{ isEdit ? 'Sửa Người dùng' : 'Thêm Người dùng' }}</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>

          <div class="modal-body">
            <form @submit.prevent="saveUser">
              <div class="row g-3">
                <div class="col-md-6">
                  <label class="form-label">Username</label>
                  <input v-model="form.username" class="form-control" required />
                </div>
                <div class="col-md-6">
                  <label class="form-label">Tên hiển thị</label>
                  <input v-model="form.displayname" class="form-control" required />
                </div>
                <div v-if="!isEdit" class="col-md-6">
                  <label class="form-label">Mật khẩu</label>
                  <input v-model="form.password" type="password" class="form-control" required />
                </div>
                <div v-if="!isEdit" class="col-md-6">
                  <label class="form-label">Xác nhận mật khẩu</label>
                  <input v-model="form.confirmPassword" type="password" class="form-control" required />
                </div>
                <div class="col-md-6">
                  <label class="form-label">Email</label>
                  <input v-model="form.useremail" type="email" class="form-control" />
                </div>
                <div class="col-md-6">
                  <label class="form-label">Số điện thoại</label>
                  <input v-model="form.phonenumber" class="form-control" />
                </div>
                <div class="col-md-6">
                  <label class="form-label">Ngày sinh</label>
                  <input v-model="form.birthday" type="date" class="form-control" />
                </div>
                <div class="col-md-6">
                  <label class="form-label">Quyền</label>
                  <select v-model="form.userrole" class="user-role-select form-control form-select">
                    <option value="user">user</option>
                    <option value="staff">staff</option>
                    <option value="admin">admin</option>
                  </select>
                </div>
                <div class="col-12">
                  <label class="form-label">Địa chỉ</label>
                  <input v-model="form.address" class="form-control" />
                </div>
                <div v-if="isEdit" class="col-md-6">
                  <label class="form-label">Ảnh đại diện</label>
                  <input type="file" class="form-control" @change="handleFileUpload" accept="image/*" />
                  <img v-if="form.imagePreview" :src="form.imagePreview" class="img-preview mt-2" />
                </div>
                <div class="col-md-6">
                  <label class="form-label">Trạng thái kích hoạt</label>
                  <select v-model="form.isactive" class="user-role-select form-control form-select">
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

    <div class="modal fade" id="userDetailModal" tabindex="-1" aria-hidden="true">
      <div class="modal-dialog modal-md">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Chi tiết khách hàng</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <div v-if="selected" class="user-detail-content">
              <div class="user-detail-avatar-container">
                <img v-if="selected.avatar_url || selected.image_link"
                  :src="getFullImageUrl(selected.avatar_url || selected.image_link)" class="user-detail-avatar" />
                <div v-else class="user-detail-avatar-placeholder">👤</div>
              </div>
              <div class="row g-3">
                <div class="col-md-6">
                  <div class="detail-item">
                    <dt>Tên</dt>
                    <dd>{{ selected.displayname || selected.username }}</dd>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="detail-item">
                    <dt>Username</dt>
                    <dd>{{ selected.username }}</dd>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="detail-item">
                    <dt>Email</dt>
                    <dd>{{ selected.useremail }}</dd>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="detail-item">
                    <dt>Phone</dt>
                    <dd>{{ selected.phonenumber }}</dd>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="detail-item">
                    <dt>Ngày sinh</dt>
                    <dd>{{ selected.birthday }}</dd>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="detail-item">
                    <dt>Đăng nhập</dt>
                    <dd>{{ selected.oauth_provider || 'local' }}</dd>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="detail-item">
                    <dt>Quyền</dt>
                    <dd>{{ selected.userrole }}</dd>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="detail-item">
                    <dt>Trạng thái</dt>
                    <dd><span class="badge" :class="selected.isactive ? 'active' : 'inactive'">{{ selected.isactive ?
                      'Kích hoạt' : 'Chưa kích hoạt' }}</span></dd>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="detail-item">
                    <dt>Ngày tạo</dt>
                    <dd>{{ formatDate(selected.created_at || selected.createdAt) }}</dd>
                  </div>
                </div>
                <div class="col-12">
                  <div class="detail-item">
                    <dt>Địa chỉ</dt>
                    <dd>{{ selected.address }}</dd>
                  </div>
                </div>
              </div>
            </div>
            <div v-else class="text-center text-muted">Không có dữ liệu</div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-cancel" data-bs-dismiss="modal">Đóng</button>
            <button class="btn btn-edit-product" @click.prevent="openEditModal(selected)">Sửa</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { Modal } from 'bootstrap';
import { useUserStore } from '../store/user';
import { useAuthStore } from '../store/auth';
import { formatDate } from '../utils/dateconvert';
import { getFullImageUrl } from '../utils/index';
import Pagination from '../components/Pagination.vue';

const userStore = useUserStore();
const authStore = useAuthStore();
const users = ref([]);
const total = ref(0);
const page = ref(1);
const limit = ref(8);
const search = ref('');
const sortBy = ref("id");
const sortDir = ref("asc");
const form = ref({
  id: null,
  username: '',
  displayname: '',
  useremail: '',
  phonenumber: '',
  birthday: '',
  address: '',
  userrole: 'user',
  isactive: true,
  image: null,
  imagePreview: '',
});
const isEdit = ref(false);
const selected = ref(null);

let modalEdit = null;
let modalDetail = null;

onMounted(async () => {
  await loadUsers();
  const modalEditEl = document.getElementById('userModal');
  const modalDetailEl = document.getElementById('userDetailModal');
  if (modalEditEl) modalEdit = new Modal(modalEditEl);
  if (modalDetailEl) modalDetail = new Modal(modalDetailEl);
});

const loadUsers = async () => {
  try {
    const res = await userStore.getUsers({
      page: page.value,
      limit: limit.value,
      search: search.value,
      sortBy: sortBy.value,
      sortDir: sortDir.value,
    });
    users.value = res.data;
    total.value = res.total;
  } catch (err) {
    console.error('Load users error', err);
  }
};

const onSearch = async () => {
  page.value = 1;
  await loadUsers();
};

function openEditModal(user = null) {
  isEdit.value = !!user;
  if (user) {
    form.value = {
      id: user.id,
      username: user.username || '',
      displayname: user.displayname || '',
      useremail: user.useremail || user.email || '',
      phonenumber: user.phonenumber || user.phone || '',
      birthday: user.birthday || '',
      address: user.address || '',
      userrole: user.userrole || user.role || 'user',
      isactive: typeof user.isactive === 'boolean' ? user.isactive : true,
      image: null,
      imagePreview: getFullImageUrl(user.avatar_url || user.image_link) || '',
    };
    try { modalDetail.hide(); } catch (e) { }
  } else {
    form.value = {
      id: null,
      username: '',
      displayname: '',
      useremail: '',
      phonenumber: '',
      birthday: '',
      address: '',
      userrole: 'user',
      isactive: true,
      image: null,
      imagePreview: '',
    };
  }
  modalEdit.show();
}

function openDetailModal(user) {
  selected.value = user;
  modalDetail.show();
}

function handleFileUpload(e) {
  const file = e.target.files?.[0];
  if (file) {
    form.value.image = file;
    form.value.imagePreview = URL.createObjectURL(file);
  }
}

async function saveUser() {
  try {
    const payload = new FormData();
    payload.append('username', form.value.username);
    payload.append('displayname', form.value.displayname);
    payload.append('useremail', form.value.useremail);
    payload.append('phonenumber', form.value.phonenumber);
    payload.append('birthday', form.value.birthday);
    payload.append('address', form.value.address);
    payload.append('userrole', form.value.userrole);
    payload.append('isactive', form.value.isactive ? '1' : '0');

    if (form.value.image) {
      payload.append('avatar', form.value.image);
    }

    if (isEdit.value && form.value.id) {
      if (userStore && typeof userStore.updateUser === 'function') {
        try {
          await userStore.updateUser(form.value.id, payload);
          await loadUsers();
          alert('Cập nhật người dùng thành công!');
        } catch (error) {
          console.error('Error updating user:', error);
          alert('Cập nhật thất bại: ' + (error.message || 'Không rõ nguyên nhân.'));
        }
      }
    } else {
      if (form.value.password !== form.value.confirmPassword) {
        alert('Mật khẩu và xác nhận mật khẩu không khớp');
        return;
      }
      if (authStore && typeof authStore.registerAdmin === 'function') {
        try {
          const createPayload = {
            username: form.value.username,
            displayname: form.value.displayname,
            useremail: form.value.useremail,
            userpassword: form.value.password,
            phonenumber: form.value.phonenumber,
            birthday: form.value.birthday,
            address: form.value.address,
            userrole: form.value.userrole,
            isactive: form.value.isactive,
          };
          await authStore.registerAdmin(createPayload);
          await loadUsers();
          alert('Tạo người dùng mới thành công!');
        } catch (error) {
          console.error('Error registering admin:', error);
          alert('Tạo người dùng thất bại: ' + (error.message || 'Không rõ nguyên nhân.'));
        }
      }
    }
    modalEdit.hide();
  } catch (err) {
    alert('Lỗi khi lưu người dùng');
    console.error('Save user error:', err);
  }
}

async function deleteUser(id) {
  if (!confirm('Bạn có chắc muốn xoá khách hàng này?')) return;
  try {
    if (userStore && typeof userStore.deleteUser === 'function') {
      try {
        await userStore.deleteUser(id);
        await loadUsers();
        alert('Xoá khách hàng thành công!');
      } catch (error) {
        console.error('Error deleting user:', error);
        alert('Xóa khách hàng thất bại: ' + (error.message || 'Không rõ nguyên nhân.'));
      }
    } else {
      console.error('User store not found or deleteUser not defined');
    }
  } catch (err) {
    console.error('Delete user error', err);
    alert('Lỗi khi xoá người dùng');
  }
}
</script>

<style scoped>
/* Page Layout */
.user-management-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 30px;
  background-color: #fce4ec;
  /* Nền hồng nhạt */
  border-radius: 12px;
  font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
}

.page-title {
  text-align: center;
  color: #c2185b;
  /* Màu hồng đậm */
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 30px;
  border-bottom: 2px solid #f06292;
  padding-bottom: 10px;
}

/* Common Card & Buttons */
.card-style {
  background-color: #fff;
  padding: 25px;
  border-radius: 12px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
  margin-bottom: 25px;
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

/* User Actions Section */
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

.form-control,
.custom-form-select {
  width: 100%;
  padding: 12px 40px 12px 18px;
  border: 1px solid #f06292;
  border-radius: 25px;
  font-size: 1rem;
  transition: all 0.2s ease-in-out;
}

.form-control:focus,
.custom-form-select:focus {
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

.btn-add-user {
  background-color: #f06292;
  color: white;
  white-space: nowrap;
}

.btn-add-user:hover {
  background-color: #d84379;
  transform: translateY(-2px);
}

/* User Grid & Cards */
.user-list-grid {
  display: grid;
  /* grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); */
  grid-template-columns: repeat(1, 1fr);
  gap: 20px;
  margin-bottom: 25px;
}

.user-card {
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  cursor: pointer;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.user-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.12);
}

.card-header {
  display: flex;
  align-items: center;
  padding: 20px;
  border-bottom: 1px solid #eee;
}

.user-avatar-wrapper {
  flex-shrink: 0;
  margin-right: 15px;
}

.user-avatar {
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: 50%;
  border: 2px solid #f06292;
}

.user-avatar-placeholder {
  width: 60px;
  height: 60px;
  background-color: #fce4ec;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  color: #c2185b;
}

.user-info-main {
  flex-grow: 1;
}

.user-name {
  font-weight: 600;
  color: #333;
  margin-bottom: 5px;
}

.user-badges .badge {
  font-weight: 500;
  font-size: 0.75rem;
  padding: 4px 8px;
  border-radius: 10px;
  margin-right: 5px;
}

.user-role-badge {
  background-color: #f8bbd0;
  color: #c2185b;
}

.user-status-badge.active {
  background-color: #a5d6a7;
  color: #2e7d32;
}

.user-status-badge.inactive {
  background-color: #b0bec5;
  color: #455a64;
}

.card-body {
  padding: 20px;
}

.user-details-list {
  list-style: none;
  padding: 0;
  margin: 0;
  font-size: 0.9rem;
  color: #666;
}

.user-details-list li {
  margin-bottom: 8px;
  display: flex;
  align-items: center;
}

.user-details-list li strong {
  min-width: 80px;
  font-weight: 600;
  color: #444;
}

.card-footer {
  padding: 15px 20px;
  background-color: #f8f9fa;
  border-top: 1px solid #eee;
  display: flex;
  justify-content: center;
  gap: 10px;
}

/* Action Buttons */
.btn-edit-product {
  background-color: #fbc02d;
  color: white;
  padding: 8px 16px;
  border-radius: 8px;
}

.btn-edit-product:hover {
  background-color: #f9a825;
}

.btn-delete-product {
  background-color: #e53935;
  color: white;
  padding: 8px 16px;
  border-radius: 8px;
}

.btn-delete-product:hover {
  background-color: #d32f2f;
}

.no-users-message {
  text-align: center;
  color: #777;
  padding: 30px;
  border: 2px dashed #f06292;
  border-radius: 12px;
  background-color: #fff;
  font-weight: 500;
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

.modal-body {
  padding: 2rem;
}

.form-label {
  font-weight: 600;
  color: #555;
  margin-bottom: 8px;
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

/* Specific Modal Details */
.user-detail-content {
  text-align: center;
}

.user-detail-avatar-container {
  margin-bottom: 20px;
}

.user-detail-avatar {
  width: 100px;
  height: 100px;
  object-fit: cover;
  border-radius: 50%;
  border: 3px solid #f06292;
}

.user-detail-avatar-placeholder {
  width: 100px;
  height: 100px;
  background-color: #fce4ec;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  color: #c2185b;
}

/* .user-detail-list {
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
  text-align: left;
} */

.detail-item dt {
  font-weight: 600;
  color: #444;
  margin-bottom: 4px;
}

.detail-item dd {
  margin-bottom: 0;
  color: #666;
}

.img-preview {
  max-width: 120px;
  height: auto;
  border-radius: 8px;
  border: 1px solid #ddd;
}

.user-role-select {
  margin: 8px 0;
}

@media (max-width: 768px) {
  .product-actions {
    flex-direction: column; /* Stack elements vertically */
    align-items: stretch;  /* Stretch to fill the full width */
  }
}

/* Cho màn hình từ 768px trở lên (Tablet) */
@media (min-width: 768px) {
  .user-list-grid {
    /* Chia thành 2 cột */
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Cho màn hình từ 992px trở lên (Laptop) */
@media (min-width: 992px) {
  .user-list-grid {
    /* Chia thành 3 cột (nếu muốn) hoặc giữ 2 cột */
    grid-template-columns: repeat(3, 1fr);
  }
}

/* Cho màn hình từ 1200px trở lên (Desktop) */
@media (min-width: 1200px) {
  .user-list-grid {
    /* Chia thành 4 cột */
    grid-template-columns: repeat(4, 1fr);
  }
}
</style>