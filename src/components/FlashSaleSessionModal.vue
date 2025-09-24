<template>
  <div class="modal fade" id="flashSaleSessionModal" tabindex="-1" aria-hidden="true" :class="{ 'show d-block': show }">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content">
        <div class="modal-header">
          <h5 class="modal-title">{{ sessionData ? 'Sửa đợt Flash Sale' : 'Thêm đợt Flash Sale mới' }}</h5>
          <button type="button" class="btn-close" @click="$emit('close')"></button>
        </div>
        <div class="modal-body">
          <form @submit.prevent="saveSession">
            <div class="mb-3">
              <label class="form-label">Tên đợt:</label>
              <input v-model="form.name" type="text" class="form-control" required />
            </div>
            <div class="mb-3">
              <label class="form-label">Thời gian bắt đầu:</label>
              <input v-model="form.start_time" type="datetime-local" class="form-control" required />
            </div>
            <div class="mb-3">
              <label class="form-label">Thời gian kết thúc:</label>
              <input v-model="form.end_time" type="datetime-local" class="form-control" required />
            </div>
            <div class="mt-4 d-flex justify-content-end gap-2">
              <button type="button" class="btn btn-cancel" @click="$emit('close')">Hủy</button>
              <button type="submit" class="btn btn-save">Lưu</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, defineProps, defineEmits } from 'vue';
import { toISODateTime } from '../utils/dateconvert';

const props = defineProps({
  show: Boolean,
  sessionData: Object
});

const emit = defineEmits(['close', 'save']);

const form = ref({
  id: null,
  name: '',
  start_time: '',
  end_time: ''
});

watch(() => props.sessionData, (newVal) => {
  if (newVal) {
    form.value = { ...newVal, 
      start_time: toISODateTime(newVal.start_time), 
      end_time: toISODateTime(newVal.end_time) 
    };
    console.log(form.value);
    
  } else {
    form.value = { id: null, name: '', start_time: '', end_time: '' };
  }
}, { immediate: true });

const saveSession = () => {
  emit('save', { ...form.value });
};
</script>

<style scoped>
.modal {
  background-color: rgba(0, 0, 0, 0.5);
}
.modal-content {
  border-radius: 12px;
  border: none;
}
.modal-header {
  background-color: #fce4ec;
  border-bottom: 1px solid #f06292;
  border-top-left-radius: 12px;
  border-top-right-radius: 12px;
}
.modal-title {
  font-weight: 600;
  color: #c2185b;
}
.form-control {
  border: 1px solid #f06292;
  border-radius: 8px;
}
.form-control:focus {
  border-color: #d84379;
  box-shadow: 0 0 0 0.25rem rgba(240, 98, 146, 0.25);
}
.btn-save {
  background-color: #f06292;
  color: white;
  border-radius: 20px;
  font-weight: 600;
}
.btn-save:hover {
  background-color: #d84379;
}
.btn-cancel {
  background-color: #e0e0e0;
  color: #495057;
  border-radius: 20px;
  font-weight: 600;
}
.btn-cancel:hover {
  background-color: #bdbdbd;
}
</style>