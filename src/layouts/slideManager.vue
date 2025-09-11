<template>
  <div class="slide-management">
    <h1 class="page-title">Quản lý Slide</h1>
    <div class="main-content-wrapper">
      <div class="category-actions-bar">
        <button class="btn btn-add-category" @click="openAddSlideModal">
          <i class="fa-solid fa-plus me-1"></i> Thêm Slide
        </button>
      </div>

      <div class="table-responsive">
        <div v-if="isLoading" class="loading-state">
          <div class="spinner-border text-primary" role="status">
            <span class="visually-hidden">Loading...</span>
          </div>
          <p class="mt-2 text-muted">Đang tải dữ liệu, vui lòng chờ...</p>
        </div>

        <table v-else class="table table-striped table-hover align-middle slide-table">
          <thead class="table-pink-header">
            <tr>
              <th class="col-image text-center">Hình ảnh</th>
              <th>Tiêu đề</th>
              <th>Mô tả</th>
              <th>Link</th>
              <th class="col-actions text-center">Hành động</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="slides.length === 0">
              <td colspan="5" class="text-center text-muted py-4">Chưa có slide nào được thêm.</td>
            </tr>
            <tr v-for="slide in slides" :key="slide.id">
              <td class="text-center">
                <img :src="getFullImageUrl(slide.link_url)" :alt="slide.title" class="slide-thumbnail" />
              </td>
              <td>{{ slide.title }}</td>
              <td>{{ slide.description }}</td>
              <td>
                <a :href="getFullImageUrl(slide.link_url)" target="_blank" class="link-url">{{ slide.link_url }}</a>
              </td>
              <td class="action-buttons-cell text-center">
                <button class="action-btn btn-edit me-2" @click="openEditSlideModal(slide)">
                  <i class="fa-solid fa-pen-to-square"></i>
                </button>
                <button class="action-btn btn-delete" @click="handleDeleteSlide(slide.id)">
                  <i class="fa-solid fa-trash"></i>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <AddSlideModal :isOpen="showAddSlideModal" @close="showAddSlideModal = false" @submit="handleRefreshSlides" />
      <EditSlideModal :isOpen="showEditSlideModal" :slideData="selectedSlide" @close="showEditSlideModal = false"
        @submit="handleUpdateSlide" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import AddSlideModal from '../components/addSlideModal.vue';
import EditSlideModal from '../components/editSlideModal.vue';
import { useSlide } from '../store/slide';
import { getFullImageUrl } from '../utils/index';

const slideStore = useSlide();
const slides = ref([]);
const selectedSlide = ref(null);
const showAddSlideModal = ref(false);
const showEditSlideModal = ref(false);
const isLoading = ref(true);

const refreshSlides = async () => {
  isLoading.value = true;
  try {
    const result = await slideStore.getAllSlide();
    slides.value = Array.isArray(result) ? result : [];
  } catch (err) {
    console.error('Lỗi khi tải slide:', err);
    alert('❌ Lỗi khi tải danh sách slide. Vui lòng thử lại sau.');
  } finally {
    isLoading.value = false;
  }
};

onMounted(() => {
  refreshSlides();
});

const openAddSlideModal = () => {
  showAddSlideModal.value = true;
};

const openEditSlideModal = (slideData) => {
  selectedSlide.value = { ...slideData };
  showEditSlideModal.value = true;
};

const handleRefreshSlides = () => {
  showAddSlideModal.value = false;
  refreshSlides();
};

const handleUpdateSlide = async () => {
  try {
    showEditSlideModal.value = false;
    await refreshSlides();
    alert('✅ Cập nhật slide thành công!');
  } catch (err) {
    alert('❌ Lỗi khi cập nhật slide: ' + (err.message || 'Không rõ'));
  }
};

const handleDeleteSlide = async (id) => {
  if (confirm('Bạn có chắc chắn muốn xoá slide này?')) {
    try {
      await slideStore.deleteSlide(id);
      alert('✅ Đã xóa slide thành công!');
      refreshSlides();
    } catch (err) {
      alert('❌ Lỗi khi xóa slide: ' + (err.message || 'Không rõ'));
    }
  }
};
</script>

<style scoped>
/* GENERAL STYLES */
.slide-management {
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
  border-bottom: 2px solid #eee;
  padding-bottom: 15px;
  flex-wrap: wrap;
  gap: 15px;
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
.table-responsive {
  overflow-x: auto;
}

.table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.slide-table th,
.slide-table td {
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

.slide-table tbody tr:last-child td {
  border-bottom: none;
}

.slide-table tbody tr:hover {
  background-color: #fce4ec;
}

.slide-thumbnail {
  width: 100px;
  height: 60px;
  object-fit: cover;
  border-radius: 6px;
  border: 1px solid #f8bbd0;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}

.link-url {
  color: #007bff;
  text-decoration: none;
  word-break: break-all;
  font-size: 0.9em;
}

.link-url:hover {
  text-decoration: underline;
}

/* ACTION BUTTONS */
.action-buttons-cell {
  white-space: nowrap;
}

.action-btn {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  padding: 0;
  display: inline-flex;
  justify-content: center;
  align-items: center;
  color: #fff;
  transition: all 0.2s ease;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}

.action-btn.btn-edit {
  background-color: #ffd54f;
  border-color: #ffd54f;
}

.action-btn.btn-edit:hover {
  background-color: #ffc107;
  border-color: #ffc107;
}

.action-btn.btn-delete {
  background-color: #ef5350;
  border-color: #ef5350;
}

.action-btn.btn-delete:hover {
  background-color: #e53935;
  border-color: #e53935;
}

/* LOADING STATE */
.loading-state {
  text-align: center;
  padding: 40px 0;
  color: #6c757d;
}

.spinner-border {
  width: 3rem;
  height: 3rem;
  border-width: 0.3em;
}

/* RESPONSIVE ADJUSTMENTS */
@media (max-width: 768px) {
  .category-actions-bar {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>