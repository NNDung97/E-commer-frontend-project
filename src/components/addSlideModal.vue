<template>
  <div class="modal-overlay" v-if="isOpen" @click.self="closeModal">
    <div class="modal-dialog">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">Thêm Slide Mới</h5>
          <button type="button" class="btn-close" @click="closeModal" aria-label="Close"></button>
        </div>

        <form @submit.prevent="handleSubmit">
          <div class="modal-body">
            <div class="mb-3">
              <label class="form-label">Tiêu đề <span class="text-danger">*</span></label>
              <input type="text" class="form-control" v-model="form.title" placeholder="Nhập tiêu đề slide" required />
            </div>

            <div class="mb-3">
              <label class="form-label">Mô tả</label>
              <textarea class="form-control" v-model="form.description" rows="2" placeholder="Nhập mô tả"></textarea>
            </div>

            <div class="mb-3">
              <label class="form-label">Ảnh slide <span class="text-danger">*</span></label>
              <div class="image-upload-container">
                <div
                  class="file-drop-zone"
                  :class="{ 'is-dragover': isDragOver }"
                  @dragover.prevent="onDragOver"
                  @dragleave.prevent="onDragLeave"
                  @drop.prevent="onDrop"
                >
                  <input
                    type="file"
                    ref="fileInputRef"
                    @change="handleFileChange"
                    accept="image/*"
                    hidden
                  />
                  <div v-if="!form.imagePreview" class="empty-state" @click="triggerFileSelect">
                    <i class="fa-solid fa-cloud-arrow-up icon-upload"></i>
                    <p>Chọn hoặc kéo ảnh vào đây</p>
                  </div>
                  <div v-else class="preview-state">
                    <img :src="form.imagePreview" alt="Preview" class="img-preview" />
                  </div>
                </div>

                <div class="custom-file-input-wrapper">
                  <button type="button" class="btn btn-select-file" @click="triggerFileSelect"
                  style="border-radius: 0; padding: 0 24px; text-transform: none; border-right: 1px solid #f06292;"
                  >Chọn tệp</button>
                  <span class="file-name">{{ form.image ? form.image.name : 'Không có tệp nào được chọn' }}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="modal-footer">
            <button type="button" class="btn btn-cancel" @click="closeModal">HỦY</button>
            <button type="submit" class="btn btn-save" :disabled="isSubmitting || !form.image">
              <span v-if="isSubmitting" class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
              <span v-if="isSubmitting">ĐANG THÊM...</span>
              <span v-else>THÊM</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useSlide } from '../store/slide';

const slideStore = useSlide();

const props = defineProps({
  isOpen: Boolean,
});
const emit = defineEmits(['close', 'submit']);

const isSubmitting = ref(false);
const isDragOver = ref(false);
const fileInputRef = ref(null);

const form = ref({
  title: '',
  description: '',
  image: null,
  imagePreview: '',
});

// Drag & Drop Handlers
function onDragOver() {
  isDragOver.value = true;
}

function onDragLeave() {
  isDragOver.value = false;
}

function onDrop(event) {
  isDragOver.value = false;
  const file = event.dataTransfer.files[0];
  processFile(file);
}

// File Input Handler
function handleFileChange(event) {
  const file = event.target.files[0];
  processFile(file);
}

function processFile(file) {
  if (file && file.type.startsWith('image/')) {
    removeExistingPreview();
    form.value.image = file;
    form.value.imagePreview = URL.createObjectURL(file);
  } else {
    alert('Vui lòng chỉ chọn tệp hình ảnh.');
  }
}

function triggerFileSelect() {
  fileInputRef.value.click();
}

function removeExistingPreview() {
  if (form.value.imagePreview) {
    URL.revokeObjectURL(form.value.imagePreview);
  }
}

async function handleSubmit() {
  if (!form.value.image) {
    alert('Vui lòng chọn ảnh trước khi lưu.');
    return;
  }

  isSubmitting.value = true;
  try {
    await slideStore.uploadSlide(form.value);
    alert('Thêm slide thành công!');
    emit('submit');
  } catch (err) {
    console.error('Lỗi khi tải lên slide:', err);
    alert('Tải lên thất bại: ' + (err.message || 'Không rõ nguyên nhân.'));
  } finally {
    isSubmitting.value = false;
  }
}

function closeModal() {
  removeExistingPreview();
  resetForm();
  emit('close');
}

function resetForm() {
  form.value = {
    title: '',
    description: '',
    image: null,
    imagePreview: '',
  };
  if (fileInputRef.value) {
    fileInputRef.value.value = '';
  }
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
  background-color: rgba(0, 0, 0, 0.5);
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
  max-height: calc(100vh - 3.5rem);
  display: flex;
  flex-direction: column;
}

/* Modal Content */
.modal-content {
  background-color: #fff;
  border-radius: 12px;
  border: none;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  height: 100%;
}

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

/* Image Upload & Preview */
.image-upload-container {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.file-drop-zone {
  border: 2px dashed #f06292;
  border-radius: 8px;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;
  overflow: hidden;
  min-height: 120px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: #fff;
}

.file-drop-zone.is-dragover {
  background-color: #fff5f8;
}

.preview-state {
  max-width: 250px;
  max-height: 250px;
  width: 100%;
  height: auto;
  overflow: hidden;
}

.img-preview {
  width: 100%;
  height: auto;
  object-fit: cover;
  display: block;
}

.empty-state {
  color: #f06292;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  padding: 2rem;
}

.icon-upload {
  font-size: 3rem;
  color: #f06292;
  margin-bottom: 0.5rem;
}

.empty-state p {
  margin-top: 5px;
  margin-bottom: 0;
  font-weight: 500;
  font-size: 1rem;
}

/* CSS mới cho nút chọn tệp theo yêu cầu */
.custom-file-input-wrapper {
  display: flex;
  align-items: center;
  border: 1px solid #f06292;
  border-radius: 8px;
  overflow: hidden;
  height: 40px;
  max-width: 450px;
}

.btn-select-file {
  /* background-color: #fce4ec; */
  color: #c2185b;
  border: none;
  /* Đã chỉnh lại viền phải để trông giống hình hơn */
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
  /* Đã chỉnh lại màu và font-style để khớp hình */
  color: #8a8a8a;
  font-style: normal;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  font-size: 0.9em;
}

/* Footer & Buttons */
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