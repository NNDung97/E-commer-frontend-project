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
          <th>Ngày tạo</th>
          <!-- <th>Trạng thái</th> -->
          <th class="text-center">Hành động</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(cat, index) in filteredCategories" :key="cat.id">
          <td>{{ index + 1 }}</td>
          <td>{{ cat.name }}</td>
          <td>{{ cat.description }}</td>
          <td>{{ formatDate(cat.createdAt) }}</td>
          <!-- <td>
            <span :class="['badge', cat.active ? 'bg-success' : 'bg-secondary']">
              {{ cat.active ? 'Hoạt động' : 'Ẩn' }}
            </span>
          </td> -->
          <td class="text-center">
            <button class="btn btn-sm btn-warning me-1" @click="openModal(cat)">Sửa</button>
            <button class="btn btn-sm btn-danger" @click="deleteCategory(cat.id)">Xoá</button>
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
            <div class="form-check">
              <input type="checkbox" v-model="form.active" class="form-check-input" id="activeCheck">
              <label class="form-check-label" for="activeCheck">Hoạt động</label>
            </div>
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

<script>
import { onMounted, ref, computed } from "vue";
import { Modal } from "bootstrap";
import { useCategory } from "../store/category";
import { formatDate } from "../utils/dateconvert";

export default {
  setup() {
    const cate = useCategory();
    const categories = ref([]);
    const search = ref("");
    const form = ref({ id: null, name: "", description: "", active: true });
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
        c.name.toLowerCase().includes(search.value.toLowerCase())
      )
    );

    // const formatDate = (date) => new Date(date).toLocaleDateString("vi-VN");

    const openModal = (cat = null) => {
      form.value = cat ? { ...cat } : { id: null, name: "", description: "", active: true };
      modalInstance.show();
    };

    const saveCategory = async () => {
      if (form.value.id) {
        // Cập nhật
        const idx = categories.value.findIndex(c => c.id === form.value.id);
        if (idx !== -1) categories.value[idx] = { ...form.value };
      } else {
        // Thêm mới
        const newId = categories.value.length ? Math.max(...categories.value.map(c => c.id)) + 1 : 1;
        categories.value.push({ ...form.value, id: newId, createdAt: new Date().toISOString() });
      }
      modalInstance.hide();
    };

    const deleteCategory = async (id) => {
      if (confirm("Bạn có chắc muốn xoá danh mục này?")) {
        categories.value = categories.value.filter(c => c.id !== id);
      }
    };

    return {
      categories, search, form, filteredCategories, formatDate,
      openModal, saveCategory, deleteCategory
    };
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
