<template>
  <div class="category-management">
    <h1 class="page-title">Quản lý Danh Mục</h1>
    <div class="main-content-wrapper">

      <div class="category-actions-bar">
        <div class="search-input-group">
          <input v-model="search" type="text" class="form-control" placeholder="Tìm danh mục...">
          <i class="fa-solid fa-magnifying-glass search-icon"></i>
        </div>
        <button class="btn btn-add-category" @click="openModal()">
          <i class="fa-solid fa-plus me-1"></i> Thêm mới
        </button>
      </div>

      <div class="table-responsive">
        <table class="table table-striped table-hover align-middle category-table">
          <thead class="table-pink-header">
            <tr>
              <th scope="col" class="text-center">#</th>
              <th scope="col">Tên danh mục</th>
              <th scope="col">Mô tả</th>
              <th scope="col" class="text-center">Ảnh</th>
              <th scope="col">Ngày tạo</th>
              <th scope="col" class="text-center">Hành động</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="isLoading">
              <td colspan="6" class="text-center py-4">
                <div class="spinner-border text-primary" role="status">
                  <span class="visually-hidden">Đang tải...</span>
                </div>
              </td>
            </tr>
            <tr v-else-if="filteredCategories.length === 0">
              <td colspan="6" class="text-center py-4 text-muted">Không tìm thấy danh mục nào.</td>
            </tr>
            <tr v-for="(cat, index) in filteredCategories" :key="cat.id">
              <td class="text-center">{{ index + 1 }}</td>
              <td>{{ cat.name }}</td>
              <td>{{ cat.description }}</td>
              <td class="text-center">
                <img v-if="cat.image_link" :src="getFullImageUrl(cat.image_link)" :alt="cat.name"
                  class="category-thumb" />
                <i v-else class="fa-solid fa-image-slash text-muted no-image-icon" title="Không có ảnh"></i>
              </td>
              <td>{{ formatDate(cat.createdAt) }}</td>
              <td class="text-center action-buttons">
                <button class="btn btn-sm btn-action btn-edit me-2" @click.stop="openModal(cat)">
                  <i class="fa-solid fa-pen-to-square"></i>
                </button>
                <button class="btn btn-sm btn-action btn-delete" @click.stop="deleteCategory(cat.id)">
                  <i class="fa-solid fa-trash"></i>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="modal fade" id="categoryModal" tabindex="-1" aria-labelledby="categoryModalLabel" aria-hidden="true">
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title" id="categoryModalLabel">{{ form.id ? 'Sửa danh mục' : 'Thêm danh mục' }}</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
              <div class="mb-3">
                <label for="categoryName" class="form-label">Tên danh mục <span class="text-danger">*</span></label>
                <input v-model.trim="form.name" class="form-control" id="categoryName" placeholder="Nhập tên danh mục"
                  required>
              </div>
              <div class="mb-3">
                <label for="categoryDescription" class="form-label">Mô tả</label>
                <textarea v-model.trim="form.description" class="form-control" id="categoryDescription" rows="2"
                  placeholder="Nhập mô tả"></textarea>
              </div>
              <div class="mb-3">
                <label class="form-label">Ảnh danh mục <span v-if="!form.id" class="text-danger">*</span></label>
                <div class="image-preview-area mb-2" :class="{ 'is-dragover': isDragOver }"
                  @dragover.prevent="handleDragOver" @dragleave.prevent="handleDragLeave" @drop.prevent="handleDrop">
                  <img v-if="form.imagePreview" :src="form.imagePreview" alt="Preview"
                    class="img-fluid rounded border p-1" />
                  <div v-else class="image-placeholder-box">
                    <i class="fa-solid fa-cloud-arrow-up"></i>
                    <p class="mb-0">Chọn hoặc kéo ảnh vào đây</p>
                  </div>
                </div>
                <input type="file" class="form-control" @change="handleFileUpload" accept="image/*" />
                <small v-if="form.id" class="form-text text-muted mt-1">Để trống nếu không muốn thay đổi ảnh.</small>
              </div>
            </div>
            <div class="modal-footer">
              <button class="btn btn-secondary" data-bs-dismiss="modal">Hủy</button>
              <button class="btn btn-save" @click="saveCategory"
                :disabled="isSubmitting || !form.name.trim() || (!form.id && !form.image)">
                <span v-if="isSubmitting" class="spinner-border spinner-border-sm me-2"></span>
                {{ form.id ? 'Cập nhật' : 'Thêm' }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref, computed } from "vue";
import { Modal } from "bootstrap";
import { useCategoryStore } from "../store/category";
import { formatDate } from "../utils/dateconvert";
import { getFullImageUrl } from '../utils/index';

const categoryStore = useCategoryStore();
const categories = ref([]);
const search = ref("");
const form = ref({
  id: null,
  name: "",
  description: "",
  image: null,
  imagePreview: "",
});

const isLoading = ref(true);
const isSubmitting = ref(false);
const isDragOver = ref(false);
let modalInstance;

onMounted(async () => {
  await loadCategories();
  const modalElement = document.getElementById("categoryModal");
  if (modalElement) {
    modalInstance = new Modal(modalElement);
  }
});

const loadCategories = async () => {
  isLoading.value = true;
  try {
    const result = await categoryStore.getAllCategories();
    categories.value = result || [];
  } catch (error) {
    console.error("Lỗi khi tải danh mục:", error);
    alert('Đã xảy ra lỗi khi tải danh mục. Vui lòng thử lại sau.');
  } finally {
    isLoading.value = false;
  }
};

const filteredCategories = computed(() => {
  if (!search.value) {
    return categories.value;
  }
  const searchTerm = search.value.toLowerCase();
  return categories.value.filter(c =>
    (c.name || '').toLowerCase().includes(searchTerm) ||
    (c.description || '').toLowerCase().includes(searchTerm)
  );
});

const openModal = (cat = null) => {
  form.value = {
    id: null,
    name: "",
    description: "",
    image: null,
    imagePreview: "",
  };

  if (cat) {
    form.value.id = cat.id;
    form.value.name = cat.name;
    form.value.description = cat.description;
    if (cat.image_link) {
      form.value.imagePreview = getFullImageUrl(cat.image_link);
    }
  }

  modalInstance.show();
};

const handleFileUpload = (event) => {
  const file = event.target.files?.[0];
  if (file) {
    form.value.image = file;
    form.value.imagePreview = URL.createObjectURL(file);
  }
};

const handleDragOver = () => {
  isDragOver.value = true;
};

const handleDragLeave = () => {
  isDragOver.value = false;
};

const handleDrop = (event) => {
  isDragOver.value = false;
  const files = event.dataTransfer.files;
  if (files.length > 0) {
    const file = files[0];
    if (file.type.startsWith('image/')) {
      form.value.image = file;
      form.value.imagePreview = URL.createObjectURL(file);
    } else {
      alert('Vui lòng chỉ kéo thả tệp ảnh.');
    }
  }
};

const saveCategory = async () => {
  if (!form.value.name.trim()) {
    alert('Tên danh mục không được để trống.');
    return;
  }
  if (!form.value.id && !form.value.image) {
    alert('Vui lòng chọn ảnh cho danh mục mới.');
    return;
  }

  isSubmitting.value = true;
  try {
    const data = new FormData();
    data.append("name", form.value.name);
    data.append("description", form.value.description || '');

    if (form.value.image) {
      data.append("image", form.value.image);
    }

    if (form.value.id) {
      await categoryStore.updateCategory(form.value.id, data);
      alert('Cập nhật danh mục thành công!');
    } else {
      await categoryStore.createCategory(data);
      alert('Thêm danh mục thành công!');
    }

    modalInstance.hide();
    await loadCategories();
  } catch (error) {
    console.error("Lỗi khi lưu danh mục:", error);
    alert("Có lỗi xảy ra khi lưu danh mục: " + (error.response?.data?.message || error.message || 'Vui lòng kiểm tra lại thông tin.'));
  } finally {
    isSubmitting.value = false;
  }
};

const deleteCategory = async (id) => {
  if (confirm("Bạn có chắc muốn xoá danh mục này?")) {
    try {
      await categoryStore.deleteCategory(id);
      alert('Xóa danh mục thành công!');
      categories.value = categories.value.filter(c => c.id !== id);
    } catch (error) {
      console.error("Lỗi khi xoá danh mục:", error);
      alert("Có lỗi xảy ra khi xoá danh mục: " + (error.response?.data?.message || error.message || 'Vui lòng thử lại.'));
    }
  }
};
</script>

<style scoped>
/* GENERAL STYLES */
.category-management {
  max-width: 1200px;
  margin: 0 auto;
  padding: 30px;
  background-color: #fce4ec;
  /* Nền hồng nhạt */
  border-radius: 12px;
  font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
}
.main-content-wrapper {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  background-color: #ffffff;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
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

/* ACTION BAR & SEARCH */
.category-actions-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
  flex-wrap: wrap;
  gap: 15px;
}

.search-input-group {
  position: relative;
  flex-grow: 1;
  max-width: 400px;
}

.search-input-group .form-control {
  padding-right: 40px;
  border-radius: 20px;
}

.search-icon {
  position: absolute;
  right: 15px;
  top: 50%;
  transform: translateY(-50%);
  color: #999;
  pointer-events: none;
}

.btn-add-category {
  background-color: #f06292;
  border-color: #f06292;
  color: #fff;
  border-radius: 20px;
  padding: 8px 20px;
  font-weight: 600;
  transition: background-color 0.2s, border-color 0.2s;
}

.btn-add-category:hover {
  background-color: #d84379;
  border-color: #d84379;
}

/* TABLE STYLES */
.table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.category-table th,
.category-table td {
  padding: 12px 15px;
  vertical-align: middle;
  border-bottom: 1px solid #f8bbd0;
}

.table-pink-header {
  background-color: #fce4ec;
}

.table-pink-header th {
  color: #c2185b;
  border-bottom: 2px solid #f8bbd0;
}

.category-table tbody tr:last-child td {
  border-bottom: none;
}

.category-table tbody tr:hover {
  background-color: #fce4ec;
}

.category-thumb {
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: 6px;
  border: 1px solid #f8bbd0;
}

.no-image-icon {
  font-size: 2rem;
  opacity: 0.6;
}

/* ACTION BUTTONS IN TABLE */
.action-buttons {
  white-space: nowrap;
}

.btn-action {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  padding: 0;
  display: inline-flex;
  justify-content: center;
  align-items: center;
  color: #fff;
  transition: all 0.2s ease;
}

.btn-action.btn-edit {
  background-color: #ffd54f;
  border-color: #ffd54f;
}

.btn-action.btn-edit:hover {
  background-color: #ffc107;
  border-color: #ffc107;
}

.btn-action.btn-delete {
  background-color: #ef5350;
  border-color: #ef5350;
}

.btn-action.btn-delete:hover {
  background-color: #e53935;
  border-color: #e53935;
}

/* MODAL STYLES */
.modal-content {
  border-radius: 12px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}

.modal-header {
  border-bottom: 1px solid #f8bbd0;
  padding: 1.25rem 1.5rem;
}

.modal-title {
  font-weight: 600;
  color: #c2185b;
}

.modal-body {
  padding: 1.5rem;
}

.form-label {
  font-weight: 500;
  color: #444;
  margin-bottom: 0.5rem;
}

.form-control,
.form-select {
  border-radius: 8px;
  border: 1px solid #f8bbd0;
  padding: 0.75rem 1rem;
}

.image-preview-area {
  min-height: 150px;
  display: flex;
  justify-content: center;
  align-items: center;
  border: 2px dashed #f8bbd0;
  border-radius: 8px;
  background-color: #fff;
  padding: 10px;
  transition: border-color 0.3s ease;
}

.image-preview-area.is-dragover {
  border-color: #f06292;
}

.img-preview {
  max-width: 100%;
  max-height: 150px;
  object-fit: contain;
  border-radius: 6px;
}

.image-placeholder-box {
  text-align: center;
  color: #ff80ab;
}

.image-placeholder-box i {
  font-size: 3rem;
  margin-bottom: 10px;
}

.image-placeholder-box p {
  font-size: 0.9rem;
}

.modal-footer {
  border-top: 1px solid #f8bbd0;
  padding: 1.25rem 1.5rem;
}

.modal-footer .btn-secondary {
  border-radius: 20px;
  padding: 8px 20px;
}

.modal-footer .btn-save {
  background-color: #f06292;
  border-color: #f06292;
  color: #fff;
  font-weight: 600;
  border-radius: 20px;
  padding: 8px 20px;
  transition: all 0.2s ease;
}

.modal-footer .btn-save:hover {
  background-color: #d84379;
  border-color: #d84379;
}

/* RESPONSIVE ADJUSTMENTS */
@media (max-width: 768px) {
  .category-actions-bar {
    flex-direction: column;
    align-items: stretch;
  }

  .search-input-group {
    max-width: 100%;
  }
}
</style>