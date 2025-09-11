<template>
  <div class="modal-overlay" v-if="isOpen" @click.self="closeModal">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">Chỉnh sửa Slide</h5>
          <button type="button" class="btn-close" @click="closeModal" aria-label="Close"></button>
        </div>

        <form @submit.prevent="handleSubmit">
          <div class="modal-body">
            <div class="mb-4">
              <label class="form-label">Tiêu đề</label>
              <input type="text" class="form-control" v-model="form.title" placeholder="Ví dụ: Giảm giá 50% toàn bộ mặt hàng" required />
            </div>

            <div class="mb-4">
              <label class="form-label">Mô tả</label>
              <textarea class="form-control" v-model="form.description" rows="3" placeholder="Nhập mô tả ngắn gọn cho slide"></textarea>
            </div>

            <div class="mb-4">
              <label class="form-label">Ảnh slide</label>
              <div class="image-preview-wrapper">
                <img v-if="form.imagePreview"
                  :src="isLocalPreview ? form.imagePreview : getFullImageUrl(form.imagePreview)"
                  alt="Slide preview"
                  class="img-preview"
                />
              </div>
              
              <div class="custom-file-input-wrapper mt-3">
                <button type="button" class="btn btn-select-file" @click="triggerFileSelect">Chọn tệp</button>
                <span class="file-name">{{ form.imageFile ? form.imageFile.name : 'Không có tệp nào được chọn' }}</span>
                <input type="file" ref="fileInputRef" @change="handleFileUpload" accept="image/*" hidden />
              </div>
              <small class="text-muted mt-2 d-block">Không chọn nếu không muốn thay ảnh hiện tại</small>
            </div>
          </div>

          <div class="modal-footer">
            <button type="button" class="btn btn-cancel" @click="closeModal">Hủy</button>
            <button type="submit" class="btn btn-save" :disabled="isSubmitting">
              <span v-if="isSubmitting" class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
              <span v-if="isSubmitting">Đang cập nhật...</span>
              <span v-else>Cập nhật</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, reactive } from 'vue';
import { useSlide } from '../store/slide';
import { getFullImageUrl } from '../utils/index';

const slideStore = useSlide();
const isSubmitting = ref(false);
const isLocalPreview = ref(false);
const fileInputRef = ref(null);

const props = defineProps({
  isOpen: Boolean,
  slideData: Object
});

const emit = defineEmits(['close', 'submit']);

const form = reactive({
  id: null,
  title: '',
  description: '',
  imageFile: null,
  imagePreview: ''
});

watch(() => props.slideData, (newData) => {
  if (newData) {
    if (form.imagePreview && isLocalPreview.value) {
      URL.revokeObjectURL(form.imagePreview);
    }
    form.id = newData.id || '';
    form.title = newData.title || '';
    form.description = newData.description || '';
    form.imagePreview = newData.link_url || '';
    form.imageFile = null;
    isLocalPreview.value = false;
  }
}, { immediate: true });

function handleFileUpload(event) {
  const file = event.target.files[0];
  if (file) {
    if (form.imagePreview && isLocalPreview.value) {
      URL.revokeObjectURL(form.imagePreview);
    }
    form.imageFile = file;
    form.imagePreview = URL.createObjectURL(file);
    isLocalPreview.value = true;
  }
}

function triggerFileSelect() {
  fileInputRef.value.click();
}

async function handleSubmit() {
  isSubmitting.value = true;
  try {
    await slideStore.updateSlide({
      id: form.id,
      title: form.title,
      description: form.description,
      image: form.imageFile
    });
    alert('Cập nhật slide thành công!');
    emit('submit');
    closeModal();
  } catch (err) {
    console.error('Lỗi khi cập nhật slide:', err);
    alert('Cập nhật thất bại: ' + (err.message || 'Không rõ nguyên nhân.'));
  } finally {
    isSubmitting.value = false;
  }
}

function closeModal() {
  if (form.imagePreview && isLocalPreview.value) {
    URL.revokeObjectURL(form.imagePreview);
  }
  emit('close');
}
</script>

<style scoped>
/* Modal Overlay & Dialog */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1050;
  transition: opacity 0.3s ease;
  overflow-y: auto;
}

.modal-dialog {
  max-width: 500px;
  width: 90%;
  margin: 1.75rem auto;
}

/* Modal Content */
.modal-content {
  background-color: #fff;
  border-radius: 12px;
  border: none;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
}

/* Modal Header */
.modal-header {
  border-bottom: 1px solid #fce4ec;
  padding: 1.25rem 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #fce4ec;
  border-top-left-radius: 12px;
  border-top-right-radius: 12px;
  flex-shrink: 0;
}

.modal-title {
  font-weight: 700;
  color: #c2185b;
  font-size: 1.25rem;
}

.btn-close {
  background-color: transparent;
  border: none;
  font-size: 1.2rem;
  color: #c2185b;
  opacity: 0.7;
  transition: opacity 0.2s;
}
.btn-close:hover {
  opacity: 1;
}

/* Modal Body */
.modal-body {
  padding: 1.5rem;
  flex-grow: 1;
  overflow-y: auto;
}

.form-label {
  font-weight: 600;
  color: #555;
  margin-bottom: 0.5rem;
}

.form-control {
  border-radius: 8px;
  padding: 0.75rem;
  border: 1px solid #f06292;
}

.form-control:focus {
  border-color: #f06292;
  box-shadow: 0 0 0 0.25rem rgba(240, 98, 146, 0.25);
}

/* Image Preview */
.image-preview-wrapper {
  border: 2px dashed #f06292;
  border-radius: 8px;
  height: 250px; /* Đặt chiều cao cố định cho khung ảnh */
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
}

.img-preview {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  display: block;
}

/* Custom File Input */
.custom-file-input-wrapper {
  display: flex;
  align-items: center;
  border: 1px solid #f06292;
  border-radius: 8px;
  overflow: hidden;
  height: 40px;
}

.btn-select-file {
  background-color: #fce4ec;
  color: #c2185b;
  border: none;
  border-right: 1px solid #f06292;
  border-radius: 0;
  padding: 0 1rem;
  height: 100%;
  font-weight: 600;
  text-transform: uppercase;
  transition: background-color 0.2s;
  flex-shrink: 0;
}

.btn-select-file:hover {
  background-color: #f8bbd0;
}

.file-name {
  flex-grow: 1;
  padding: 0 0.75rem;
  color: #8a8a8a;
  font-style: normal;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  font-size: 0.9em;
}

/* Modal Footer & Buttons */
.modal-footer {
  border-top: 1px solid #eee;
  padding: 1.5rem;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  flex-shrink: 0;
}

.btn {
  border-radius: 20px;
  padding: 10px 24px;
  font-weight: 600;
  border: none;
  text-transform: uppercase;
}

.btn-cancel {
  background-color: #e0e0e0;
  color: #495057;
}

.btn-cancel:hover {
  background-color: #bdbdbd;
}

.btn-save {
  background-color: #f06292;
  color: white;
  transition: background-color 0.2s;
}

.btn-save:hover:not(:disabled) {
  background-color: #d84379;
}

.btn-save:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}

.spinner-border {
  width: 1.25rem;
  height: 1.25rem;
}
</style>