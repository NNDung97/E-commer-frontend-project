<template>
  <div class="container py-4">
    <h3 class="mb-4">📂 Quản lý danh mục sản phẩm</h3>

    <!-- Thanh tìm kiếm -->
    <div class="d-flex mb-3">
        <div class="input-group">
            <input v-model="search" type="text" class="form-control me-2" placeholder="Tìm danh mục...">
            <button class="btn btn-primary add-btn" @click="openModal()"><i class="fa-solid fa-plus fa-lg"></i> Thêm mới</button>
        </div>
    </div>

    <!-- Bảng danh mục -->
    <table class="table table-bordered table-hover align-middle">
      <thead class="table-light">
        <tr>
          <th>#</th>
          <th>Tên danh mục</th>
          <th>Mô tả</th>
          <th>Ảnh</th>
          <th>Ngày tạo</th>
          <!-- <th>Trạng thái</th> -->
          <th class="text-center">Hành động</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(cat, index) in filteredCategories" :key="cat.id" @click="openModal(cat)" style="cursor: pointer;">
          <td>{{ index + 1 }}</td>
          <td>{{ cat.name }}</td>
          <td>{{ cat.description }}</td>
          <td>
            <img v-if="cat.image_link" :src="getFullImageUrl(cat.image_link)" alt="Category Image" class="img-fluid" width="100"/>
          </td>
          <td>{{ formatDate(cat.createdAt) }}</td>
          <!-- <td>
            <span :class="['badge', cat.active ? 'bg-success' : 'bg-secondary']">
              {{ cat.active ? 'Hoạt động' : 'Ẩn' }}
            </span>
          </td> -->
          <td class="text-center">
            <button class="btn btn-sm btn-warning me-1" @click.stop="openModal(cat)">Sửa</button>
            <button class="btn btn-sm btn-danger" @click.stop="deleteCategory(cat.id)">Xoá</button>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- Modal thêm/sửa -->
    <div class="modal fade" id="categoryModal" tabindex="-1">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">{{ form.id ? 'Sửa danh mục' : 'Thêm danh mục' }}</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <div class="mb-3">
              <label>Tên danh mục</label>
              <input v-model="form.name" class="form-control" placeholder="Nhập tên danh mục">
            </div>
            <div class="mb-3">
              <label>Mô tả</label>
              <textarea v-model="form.description" class="form-control" rows="2"></textarea>
            </div>
            <div class="mb-3">
              <label v-if="form.imagePreview" class="form-label d-block">Ảnh hiện tại</label>
              <img v-if="form.imagePreview" :src="form.imagePreview" alt="Preview" class="img-fluid mb-2 rounded border" />
              <label class="form-label">Chọn ảnh</label>
              <input type="file" class="form-control" @change="handleFileUpload" accept="image/*" required />
            </div>
            <!-- <div class="form-check">
              <input type="checkbox" v-model="form.active" class="form-check-input" id="activeCheck">
              <label class="form-check-label" for="activeCheck">Hoạt động</label>
            </div> -->
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" data-bs-dismiss="modal">Đóng</button>
            <button class="btn btn-primary" @click="saveCategory">Lưu</button>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { onMounted, ref, computed } from "vue";
import { Modal } from "bootstrap";
import { useCategory } from "../store/category";
import { formatDate } from "../utils/dateconvert";
import { getFullImageUrl } from '../utils/index'; // import xong dùng trực tiếp trong template

const cate = useCategory();
const categories = ref([]);
const search = ref("");
const form = ref({ id: null, name: "", description: "", imagePreview: "", active: true });
let modalInstance;

onMounted(async () => {
  await loadCategories();
  modalInstance = new Modal(document.getElementById("categoryModal"));
});

const loadCategories = async () => {
  const result = await cate.getAllCategories();
  categories.value = result;
  console.log('Loaded categories:', categories.value);
  console.log('Formatted categories:', categories.value.map(cat => ({
    ...cat,
    createdAt: formatDate(cat.createdAt)
  })));
};

const filteredCategories = computed(() =>
  categories.value.filter(c => 
    (c.name || "").toLowerCase().includes((search.value || "").toLowerCase())
  )
);

const openModal = (cat = null) => {
  form.value = cat 
    ? { ...cat, imagePreview: getFullImageUrl(cat.image_link) }
    : { id: null, name: "", description: "", imagePreview: "", active: true };
  modalInstance.show();
};

function handleFileUpload(event) {
  const file = event.target.files[0]
  form.value.image = file
  if (file) {
    form.value.imagePreview = URL.createObjectURL(file)
  }
}

const saveCategory = async () => {
  try {
    const data = new FormData();
    data.append("name", form.value.name);
    data.append("description", form.value.description);
    if (form.value.image) {
      data.append("image", form.value.image);
    }

    if (form.value.id) {
      // 🟡 UPDATE
      await cate.updateCategory(form.value.id, data);

      // Cập nhật lại local array
      const idx = categories.value.findIndex(c => c.id === form.value.id);
      if (idx !== -1) categories.value[idx] = { ...categories.value[idx], ...form.value };
    } else {
      // 🟢 CREATE
      if (!form.value.image) return alert('Vui lòng chọn ảnh');
      const res = await cate.createCategory(data);

      categories.value.push(res);
    }

    modalInstance.hide();
    await loadCategories();
  } catch (error) {
    console.error("Lỗi khi lưu danh mục:", error);
    alert("Có lỗi xảy ra khi lưu danh mục");
  }
};

const deleteCategory = async (id) => {
  if (confirm("Bạn có chắc muốn xoá danh mục này?")) {
    try {
      await cate.deleteCategory(id);
      categories.value = categories.value.filter(c => c.id !== id);
    } catch (error) {
      console.error("Lỗi khi xoá danh mục:", error);
      alert("Có lỗi xảy ra khi xoá danh mục");
    }
  }
};
</script>

<style>
.badge {
  font-size: 0.85rem;
}
.add-btn{
    margin: .5rem 0;
}
</style>
