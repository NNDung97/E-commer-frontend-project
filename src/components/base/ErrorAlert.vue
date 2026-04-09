<template>
  <div class="error-alert" :class="{ 'alert-dismissible': dismissible }">
    <div class="alert-icon">
      <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
        <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
      </svg>
    </div>
    <div class="alert-content">
      <h4 class="alert-title">{{ title }}</h4>
      <p class="alert-message">{{ message }}</p>
      <button v-if="showRetry" @click="$emit('retry')" class="btn-retry">
        Try Again
      </button>
    </div>
    <button v-if="dismissible" @click="$emit('close')" class="alert-close">
      ×
    </button>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    default: 'Error',
  },
  message: {
    type: String,
    required: true,
  },
  dismissible: {
    type: Boolean,
    default: true,
  },
  showRetry: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['close', 'retry'])
</script>

<style scoped>
.error-alert {
  display: flex;
  gap: 12px;
  padding: 16px;
  background: #fee;
  border: 1px solid #fcc;
  border-radius: 8px;
  color: #c33;
  font-size: 14px;
}

.error-alert.alert-dismissible {
  padding-right: 40px;
  position: relative;
}

.alert-icon {
  flex-shrink: 0;
  display: flex;
  align-items: center;
}

.alert-icon svg {
  color: #c33;
}

.alert-content {
  flex: 1;
}

.alert-title {
  font-weight: 600;
  margin: 0 0 4px 0;
  font-size: 14px;
}

.alert-message {
  margin: 0;
  font-size: 13px;
  color: #a33;
}

.btn-retry {
  margin-top: 8px;
  padding: 4px 12px;
  background: #c33;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
  font-weight: 600;
}

.btn-retry:hover {
  background: #a33;
}

.alert-close {
  position: absolute;
  top: 8px;
  right: 8px;
  background: none;
  border: none;
  font-size: 24px;
  color: #c33;
  cursor: pointer;
  padding: 0;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.alert-close:hover {
  color: #a33;
}
</style>
