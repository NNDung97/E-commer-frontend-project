<template>
  <div class="modal fade show d-block" tabindex="-1" v-if="isOpen" style="background: rgba(0,0,0,0.5);">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">Chỉnh sửa Slide</h5>
          <button type="button" class="btn-close" @click="closeModal"></button>
        </div>

        <form @submit.prevent="handleSubmit">
          <div class="modal-body">
            <div class="mb-3">
              <label class="form-label">Tiêu đề</label>
              <input type="text" class="form-control" v-model="form.title" required />
            </div>

            <div class="mb-3">
              <label class="form-label">Mô tả</label>
              <textarea class="form-control" v-model="form.description" rows="3"></textarea>
            </div>

            <div class="mb-3">
              <label class="form-label d-block">Ảnh hiện tại</label>
              <!-- <img v-if="getFullImageUrl(form.imagePreview)" :src="getFullImageUrl(form.imagePreview)" alt="Preview" class="img-fluid mb-2 rounded border" /> -->
               <img v-if="form.imagePreview"
                :src="isLocalPreview ? form.imagePreview : getFullImageUrl(form.imagePreview)"
                alt="Preview"
                class="img-fluid mb-2 rounded border" />
              <input type="file" class="form-control" @change="handleFileUpload" accept="image/*" />
              <small class="text-muted">Không chọn nếu không muốn thay ảnh</small>
            </div>
          </div>

          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" @click="closeModal">Hủy</button>
            <button type="submit" class="btn btn-primary">Cập nhật</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, reactive } from 'vue'
import { getFullImageUrl } from '../utils/index'

const isLocalPreview = ref(false)

const props = defineProps({
  isOpen: Boolean,
  slideData: Object // slideData = { title, description, imageUrl }
})
const emit = defineEmits(['close', 'submit'])

const form = reactive({
  title: '',
  description: '',
  imageFile: null,
  imagePreview: ''
})

// Gán dữ liệu slide cũ mỗi khi mở modal
watch(() => props.slideData, (newData) => {
  if (newData) {
    form.id = newData.id || ''
    form.title = newData.title || ''
    form.description = newData.description || ''
    form.imagePreview = newData.link_url || ''
    form.imageFile = null
    isLocalPreview.value = false
  }
}, { immediate: true })

function handleFileUpload(event) {
  const file = event.target.files[0]
  if (file) {
    form.imageFile = file
    form.imagePreview = URL.createObjectURL(file)
    isLocalPreview.value = true
  }
}

function handleSubmit() {
  emit('submit', {
    id: form.id,
    title: form.title,
    description: form.description,
    image: form.imageFile // null nếu không thay đổi
  })
  closeModal()
}

function closeModal() {
  emit('close')
}
</script>
