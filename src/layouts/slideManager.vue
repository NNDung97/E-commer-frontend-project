<!-- SlideManager.vue -->
<template>
  <div class="container py-4">
    <div class="card-header d-flex justify-content-between align-items-center">
      <div class="mb-4">
        <h3>🖼️ Quản lý Slide</h3>
        <sub>* hãy upload ít nhất 3 hình để slide có chất lượng tốt nhất *</sub>
      </div>
      <button class="btn btn-primary" @click="openAddSlideModal"><i class="fa-solid fa-plus fa-lg"></i> Thêm Slide</button>
    </div>

    <div class="card-body table-responsive">
      <table class="table table-bordered">
        <thead>
          <tr>
            <th>Hình ảnh</th>
            <th>Tiêu đề</th>
            <th>Mô tả</th>
            <th>Link</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="slide in slidelist" :key="slide.id">
            <td><img :src="getFullImageUrl(slide.link_url)" alt="slide" width="100" /></td>
            <td>{{ slide.title }}</td>
            <td>{{ slide.description }}</td>
            <td><a :href="getFullImageUrl(slide.link_url)" target="_blank">{{ slide.link_url }}</a></td>
            <td>
              <button class="btn btn-sm btn-warning me-1" @click="openEditSlideModal(slide)"><i class="fa-solid fa-pen fa-lg"></i></button>
              <button class="btn btn-sm btn-danger" @click="deleteSlide(slide.id)"><i class="fa-solid fa-trash fa-lg"></i></button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
  <AddSlideModal :isOpen="showAddSlideModal" @close="showAddSlideModal = false" @submit="handleSlideUploaded" />
  <EditSlideModal :isOpen="showEditSlideModal"
    :slideData="selectedSlide"
    @close="showEditSlideModal = false"
    @submit="updateSlide"
  />
</template>

<script setup>
import { ref, onMounted } from 'vue'
import AddSlideModal from '../components/addSlideModal.vue'
import EditSlideModal from '../components/editSlideModal.vue'
import { useSlide } from '../store/slide'
import { getFullImageUrl } from '../utils/index'

const selectedSlide = ref(null)
const showAddSlideModal = ref(false)
const showEditSlideModal = ref(false)

const slide = useSlide()
const slidelist = ref([])

async function handleSlideUploaded() {
  const result = await slide.getAllSlide()
  if (Array.isArray(result)) {
    slidelist.value = result
  }
}

onMounted(async () => {
    const result = await slide.getAllSlide();
    
    if (Array.isArray(result)) {
        slidelist.value = result;
    } else {
        slidelist.value = [];
    }
});

const openAddSlideModal = () => {showAddSlideModal.value = true}
const openEditSlideModal = (slide) => 
{
  console.log("Cập nhật:", slide)
  selectedSlide.value = { ...slide }
  showEditSlideModal.value = true
}

async function updateSlide(updatedSlide) {
  console.log("Cập nhật:", updatedSlide)
  try {
    await slide.updateSlide(updatedSlide)
    const result = await slide.getAllSlide() // Gọi lại danh sách
    slidelist.value = Array.isArray(result) ? result : []
  } catch (error) {
    alert('❌ Lỗi khi update slide: ' + (err.message || 'Không rõ'))
  }
}

const deleteSlide = async (id) => {
  const confirmDelete = confirm('Bạn có chắc chắn muốn xoá slide này?')
  if (!confirmDelete) return

  try {
    await slide.deleteSlide(id) // Gọi API xóa trong store
    const result = await slide.getAllSlide() // Gọi lại danh sách
    slidelist.value = Array.isArray(result) ? result : []
    console.log('✅ Đã xoá và reload danh sách')
  } catch (err) {
    alert('❌ Lỗi khi xoá slide: ' + (err.message || 'Không rõ'))
  }
}
</script>
