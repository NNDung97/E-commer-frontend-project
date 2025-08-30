<template>
  <div class="container py-4">
    <!-- Header -->
    <div class="d-flex align-items-center mb-4">
      <span class="fs-3 me-2">👥</span>
      <h3 class="mb-0">Quản lý khách hàng</h3>
    </div>

    <!-- Search + Add -->
    <div class="d-flex justify-content-between mb-4">
      <!-- Search box -->
      <div class="input-group w-50">
        <input
          v-model="search"
          type="text"
          class="form-control"
          placeholder="Tìm khách hàng theo tên, username, email..."
        />
        <button class="btn btn-primary btn-search" type="button" @click="onSearch()">
          <i class="fa-solid fa-search me-1"></i> Tìm
        </button>
      </div>

      <!-- Add new -->
      <button class="btn btn-primary btn-add" @click="openEditModal(null)">
        <i class="fa-solid fa-plus me-1"></i> Thêm mới
      </button>
    </div>

  <!-- Grid folder cards -->
  <div class="row g-3">
      <div
        v-for="user in users"
        :key="user.id"
        class="col-12 col-sm-6 col-md-4 col-lg-3"
      >
        <div
          class="card h-100 shadow-sm folder-card"
          @click="openDetailModal(user)"
          style="cursor:pointer;"
        >
          <div class="card-body">
            <div class="d-flex align-items-start">
              <!-- avatar or folder icon -->
              <div class="me-3">
                <img
                  v-if="user.avatar_url || user.image_link"
                  :src="getFullImageUrl(user.avatar_url || user.image_link)"
                  alt="avatar"
                  class="rounded-circle avatar-thumb"
                />
                <div v-else class="folder-emoji">👤</div>
              </div>

              <div class="flex-grow-1">
                <h6 class="mb-1">{{ user.displayname || user.username }}</h6>
                <div class="text-muted small">
                  <div><strong>Username:</strong> {{ user.username || "-" }}</div>
                  <div><strong>Email:</strong> {{ user.useremail || user.email || "-" }}</div>
                  <div><strong>Phone:</strong> {{ user.phonenumber || user.phone || "-" }}</div>
                </div>
              </div>
            </div>

            <!-- extra info -->
            <div class="mt-3 small text-muted">
              <div><strong>Địa chỉ:</strong> {{ user.address || "-" }}</div>
              <div><strong>Ngày sinh:</strong> {{ user.birthday || "-" }}</div>
              <div><strong>Đăng nhập bằng:</strong> {{ user.oauth_provider || "local" }}</div>
              <div class="mt-1">
                <span class="badge bg-info text-dark me-1">{{ user.userrole || user.role || "user" }}</span>
                <span class="badge" :class="user.isactive ? 'bg-success' : 'bg-secondary'">
                  {{ user.isactive ? 'Kích hoạt' : 'Chưa kích hoạt' }}
                </span>
                <small class="text-muted d-block mt-1">Tạo: {{ formatDate(user.created_at || user.createdAt) }}</small>
              </div>
            </div>
          </div>

          <div class="card-footer d-flex justify-content-center gap-2">
            <!-- Edit / Delete buttons (stop propagation to avoid opening detail modal) -->
            <button
              class="btn btn-sm btn-warning"
              @click.stop="openEditModal(user)"
            >
              <i class="fa-solid fa-pen-to-square me-1"></i> Sửa
            </button>
            <button
              class="btn btn-sm btn-danger"
              @click.stop="deleteUser(user.id)"
            >
              <i class="fa-solid fa-trash me-1"></i> Xóa
            </button>
          </div>
        </div>
      </div>

      <!-- empty state -->
      <div v-if="users.length === 0" class="col-12">
        <div class="text-center text-muted py-5 border rounded">Không có khách hàng nào phù hợp</div>
      </div>
    </div>

    <!-- Pagination -->
    <!-- <div class="flex justify-between mt-3">
      <button :disabled="page === 1" @click="page-- && loadUsers()" class="px-3 py-1 border rounded">Prev</button>
      <span>Trang {{ page }}</span>
      <button :disabled="page * limit >= total" @click="page++ && loadUsers()" class="px-3 py-1 border rounded">Next</button>
    </div> -->
    <Pagination
      :current-page="page"
      :total="total"
      :limit="limit"
      @update:page="p => { page = p; loadUsers(); }"
    />

    <!-- Modal Thêm / Sửa -->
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

            <!-- Chỉ hiện khi thêm mới -->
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
              <select v-model="form.userrole" class="form-select role-input">
                <option value="user">user</option>
                <option value="staff">staff</option>
                <option value="admin">admin</option>
              </select>
            </div>

            <div class="col-12">
              <label class="form-label">Địa chỉ</label>
              <input v-model="form.address" class="form-control" />
            </div>

            <!-- Chỉ hiện khi sửa -->
            <div v-if="isEdit" class="col-md-6">
              <label class="form-label">Ảnh đại diện</label>
              <input type="file" class="form-control" @change="handleFileUpload" accept="image/*"/>
              <img v-if="form.imagePreview" :src="form.imagePreview" class="img-thumbnail mt-2" style="max-width:120px;" />
            </div>

            <div class="col-md-6">
              <label class="form-label">Trạng thái kích hoạt</label>
              <select v-model="form.isactive" class="form-select active-input">
                <option :value="true">Kích hoạt</option>
                <option :value="false">Chưa kích hoạt</option>
              </select>
            </div>
          </div>

          <div class="mt-4 d-flex justify-content-end gap-2">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Đóng</button>
            <button type="submit" class="btn btn-primary">{{ isEdit ? 'Cập nhật' : 'Tạo' }}</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</div>

    <!-- Modal Xem chi tiết (read-only) -->
    <div class="modal fade" id="userDetailModal" tabindex="-1" aria-hidden="true">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Chi tiết khách hàng</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <div v-if="selected">
              <div class="text-center mb-3">
                <img v-if="selected.avatar_url || selected.image_link" :src="getFullImageUrl(selected.avatar_url || selected.image_link)" class="rounded-circle" style="width:100px;height:100px;object-fit:cover;" />
                <div v-else class="avatar-emoji fs-1">👤</div>
              </div>
              <dl class="row">
                <dt class="col-4">Tên</dt><dd class="col-8">{{ selected.displayname || selected.username }}</dd>
                <dt class="col-4">Username</dt><dd class="col-8">{{ selected.username }}</dd>
                <dt class="col-4">Email</dt><dd class="col-8">{{ selected.useremail }}</dd>
                <dt class="col-4">Phone</dt><dd class="col-8">{{ selected.phonenumber }}</dd>
                <dt class="col-4">Địa chỉ</dt><dd class="col-8">{{ selected.address }}</dd>
                <dt class="col-4">Ngày sinh</dt><dd class="col-8">{{ selected.birthday }}</dd>
                <dt class="col-4">Đăng nhập</dt><dd class="col-8">{{ selected.oauth_provider || 'local' }}</dd>
                <dt class="col-4">Quyền</dt><dd class="col-8">{{ selected.userrole }}</dd>
                <dt class="col-4">Trạng thái</dt><dd class="col-8">{{ selected.isactive ? 'Kích hoạt' : 'Chưa' }}</dd>
                <dt class="col-4">Ngày tạo</dt><dd class="col-8">{{ formatDate(selected.created_at || selected.createdAt) }}</dd>
              </dl>
            </div>
            <div v-else class="text-center text-muted">Không có dữ liệu</div>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" data-bs-dismiss="modal">Đóng</button>
            <button class="btn btn-warning" @click.prevent="openEditModal(selected)">Sửa</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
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

// Pagination
const currentPage = ref(1);
const pageSize = ref(8); // số khách hàng mỗi trang

onMounted(async () => {
  await loadUsers();
  const modalEditEl = document.getElementById('userModal');
  const modalDetailEl = document.getElementById('userDetailModal');
  if (modalEditEl) modalEdit = new Modal(modalEditEl);
  if (modalDetailEl) modalDetail = new Modal(modalDetailEl);
});

const loadUsers = async () => {
  try {
    // if (userStore && typeof userStore.getAllUsers === 'function') {
    //   const res = await userStore.getAllUsers();
    //   users.value = Array.isArray(res) ? res : [];
    // } else {
    //   console.warn('User store not found or getAllUsers not defined');
    // }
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
  page.value = 1; // reset trang về 1
  await loadUsers();
};

// const filteredUsers = computed(() => {
//   const q = (search.value || '').toLowerCase().trim();
//   if (!q) return users.value;
//   return users.value.filter(u =>
//     (u.displayname || u.username || u.useremail || '')
//       .toLowerCase()
//       .includes(q)
//   );
// });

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
    // hide detail modal if open
    try { modalDetail.hide(); } catch(e) {}
    console.log('Edit user', form.value);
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
    console.log('Add new user');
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
    payload.append('userpassword', form.value.password);   // ✅ khớp BE
    payload.append('phonenumber', form.value.phonenumber);
    payload.append('birthday', form.value.birthday);
    payload.append('address', form.value.address);
    payload.append('userrole', form.value.userrole);
    payload.append('isactive', form.value.isactive ? '1' : '0');

    if (form.value.image) {
      payload.append('avatar', form.value.image);
    }

    // Nếu là edit user
    if (isEdit.value && form.value.id) {
      if (userStore && typeof userStore.updateUser === 'function') {
        try {
          await userStore.updateUser(form.value.id, payload);
          await loadUsers();
        } catch (error) {
          console.error('Error updating user:', error);
        }
      }
    } else {
      // Nếu là tạo user mới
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

          console.log("📦 Payload JSON:", createPayload);
          await authStore.registerAdmin(createPayload);
          await loadUsers();
        } catch (error) {
          console.error('Error registering admin:', error);
        }
      }
    }

    modalEdit.hide();
  } catch (err) {
    console.error('Save user error', err);
    alert('Lỗi khi lưu người dùng');
  }
}


async function deleteUser(id) {
  if (!confirm('Bạn có chắc muốn xoá khách hàng này?')) return;
  try {
    if (userStore && typeof userStore.deleteUser === 'function') {
      await userStore.deleteUser(id);
      await loadUsers();
    } else {
      users.value = users.value.filter(u => u.id !== id);
    }
  } catch (err) {
    console.error('Delete user error', err);
    alert('Lỗi khi xoá người dùng');
  }
}
</script>

<style scoped>
.folder-card {
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}
.folder-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 20px rgba(0,0,0,0.08);
}
.avatar-thumb {
  width:64px;
  height:64px;
  object-fit:cover;
  border-radius:50%;
  border:1px solid rgba(0,0,0,0.06);
}
.avatar-emoji {
  font-size:36px;
  width:64px;
  height:64px;
  display:flex;
  align-items:center;
  justify-content:center;
  background: #f8f9fa;
  border-radius:8px;
}
.role-input,
.active-input {
  margin: 8px 0;
}
.btn-search,
.btn-add{
  margin: 9px 0;
}
</style>
