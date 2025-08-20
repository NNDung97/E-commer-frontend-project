<template>
  <div class="modal fade show d-block" tabindex="-1" v-if="isOpen" style="background: rgba(0,0,0,0.5);">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">Thêm Slide Mới</h5>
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
              <label v-if="form.imagePreview" class="form-label d-block">Ảnh hiện tại</label>
              <img v-if="form.imagePreview" :src="form.imagePreview" alt="Preview" class="img-fluid mb-2 rounded border" />
              <label class="form-label">Chọn ảnh</label>
              <input type="file" class="form-control" @change="handleFileUpload" accept="image/*" required />
            </div>
          </div>

          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" @click="closeModal">Hủy</button>
            <button type="submit" class="btn btn-primary">Lưu</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useSlide } from '../store/slide'

const slide = useSlide()

const props = defineProps({
  isOpen: Boolean
})
const emit = defineEmits(['close', 'submit'])

const form = ref({
  title: '',
  description: '',
  image: null,
  imagePreview: ''
})

function handleFileUpload(event) {
  const file = event.target.files[0]
  form.value.image = file
  if (file) {
    form.value.imagePreview = URL.createObjectURL(file)
  }
}

async function handleSubmit() {
  if (!form.value.image) return alert('Vui lòng chọn ảnh')

  try {
    const res = await slide.uploadSlide(form.value)
    emit('submit') // Gửi tín hiệu cho component cha làm mới bảng
    resetForm()
    closeModal()
    console.log(res)
  } catch (err) {
    alert('Tải lên thất bại: ' + err.message)
  }
}

function closeModal() {
  if (form.value.imagePreview) {
    URL.revokeObjectURL(form.value.imagePreview)
  }
  emit('close')
}

function resetForm() {
  form.value = {
    title: '',
    description: '',
    image: null,
    imagePreview: ''
  }
}
</script>
