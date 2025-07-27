<!-- SlideManager.vue -->
<template>
  <div class="card">
    <div class="card-header d-flex justify-content-between align-items-center">
      <h5 class="mb-0">🖼️ Quản lý Slide</h5>
      <button class="btn btn-primary" @click="openAddModal">➕ Thêm Slide</button>
    </div>

    <div class="card-body table-responsive">
      <table class="table table-bordered">
        <thead>
          <tr>
            <th>Hình ảnh</th>
            <th>Tiêu đề</th>
            <th>Mô tả</th>
            <th>Link</th>
            <th>Thứ tự</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(slide, index) in slides" :key="index">
            <td><img :src="slide.image" alt="slide" width="100" /></td>
            <td>{{ slide.title }}</td>
            <td>{{ slide.description }}</td>
            <td><a :href="slide.link" target="_blank">{{ slide.link }}</a></td>
            <td>{{ slide.order }}</td>
            <td>
              <button class="btn btn-sm btn-warning me-1" @click="editSlide(slide)">✏️</button>
              <button class="btn btn-sm btn-danger" @click="deleteSlide(index)">🗑️</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const slides = ref([
  {
    image: 'https://via.placeholder.com/150',
    title: 'Giảm giá mùa hè',
    description: 'Sale 50% toàn bộ sản phẩm',
    link: 'https://example.com/sale',
    order: 1
  },
  {
    image: 'https://via.placeholder.com/150',
    title: 'Hàng mới về',
    description: 'Thời trang thu đông 2025',
    link: 'https://example.com/new',
    order: 2
  }
])

const openAddModal = () => {
  alert('TODO: Mở modal thêm slide mới')
}

const editSlide = (slide) => {
  alert('TODO: Sửa slide: ' + slide.title)
}

const deleteSlide = (index) => {
  if (confirm('Bạn có chắc chắn muốn xóa slide này?')) {
    slides.value.splice(index, 1)
  }
}
</script>
