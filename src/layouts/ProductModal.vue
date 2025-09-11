<template>
  <div class="modal-overlay" v-if="show" @click.self="closeModal">
    <div class="modal-content">
      <div class="modal-header">
        <h3>{{ modalTitle }}</h3>
        <button class="close-btn" @click="closeModal">&times;</button>
      </div>
      <div class="modal-body">
        <form @submit.prevent="saveProduct">
          <div class="form-group">
            <label for="name">Tên sản phẩm:</label>
            <input type="text" id="name" v-model="form.name" required />
          </div>
          <div class="form-group">
            <label for="price">Giá:</label>
            <input type="number" id="price" v-model.number="form.price" required />
          </div>
          <div class="form-group">
            <label for="image">URL Hình ảnh:</label>
            <input type="text" id="image" v-model="form.image" required />
          </div>
          <div class="form-group">
            <label for="description">Mô tả:</label>
            <textarea id="description" v-model="form.description"></textarea>
          </div>
          <div class="form-group">
            <label for="category">Danh mục:</label>
            <select id="category" v-model="form.category" required>
              <option disabled value="">Chọn một danh mục</option>
              <option>Mỹ phẩm</option>
              <option>Trang điểm</option>
              <option>Chăm sóc tóc</option>
              <option>Dụng cụ làm đẹp</option>
            </select>
          </div>
          <div class="modal-actions">
            <button type="submit" class="btn btn-primary">{{ saveButtonText }}</button>
            <button type="button" class="btn btn-secondary" @click="closeModal">Hủy</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, watch, computed } from 'vue';

const props = defineProps({
  show: Boolean,
  mode: String, // 'add' hoặc 'edit'
  productData: Object,
});

const emit = defineEmits(['close', 'save']);

const initialFormState = {
  id: null,
  name: '',
  price: null,
  image: '',
  description: '',
  category: '',
};

const form = reactive({ ...initialFormState });

// Theo dõi prop productData để cập nhật form khi ở chế độ 'edit'
watch(() => props.productData, (newData) => {
  if (newData) {
    Object.assign(form, newData);
  } else {
    Object.assign(form, initialFormState);
  }
}, { immediate: true });

const modalTitle = computed(() => {
  return props.mode === 'add' ? 'Thêm Sản phẩm Mới' : 'Chỉnh Sửa Sản phẩm';
});

const saveButtonText = computed(() => {
  return props.mode === 'add' ? 'Thêm' : 'Lưu Thay đổi';
});

const saveProduct = () => {
  emit('save', { ...form });
};

const closeModal = () => {
  emit('close');
};
</script>

<style scoped>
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
  z-index: 1000;
}
.modal-content {
  background-color: #fff;
  padding: 30px;
  border-radius: 10px;
  width: 90%;
  max-width: 600px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
}
.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 2px solid #e53935;
  padding-bottom: 15px;
  margin-bottom: 20px;
}
.modal-header h3 {
  margin: 0;
  font-size: 1.8rem;
  color: #333;
}
.close-btn {
  background: none;
  border: none;
  font-size: 2rem;
  cursor: pointer;
  color: #999;
}
.modal-body {
  padding: 0;
}
.form-group {
  margin-bottom: 15px;
}
.form-group label {
  display: block;
  font-weight: bold;
  margin-bottom: 5px;
  color: #555;
}
.form-group input, .form-group textarea, .form-group select {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  box-sizing: border-box;
}
.form-group textarea {
  min-height: 100px;
  resize: vertical;
}
.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 20px;
}
.btn {
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
  font-weight: bold;
  border: none;
}
.btn-primary {
  background-color: #28a745;
  color: white;
}
.btn-secondary {
  background-color: #6c757d;
  color: white;
}
</style>