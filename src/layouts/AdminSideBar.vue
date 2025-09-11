<template>
  <div class="sidebar bg-light shadow" :class="{ show: isMobileShow }">
    <router-link to="/" class="sidebar-header d-flex align-items-center mb-3">
      <i class="fas fa-home fs-4 me-2 text-primary"></i>
      <span class="fs-5 fw-semibold">Chee Admin</span>
    </router-link>

    <ul class="nav nav-pills flex-column mb-auto">
      <li class="nav-item" v-for="item in menuItems" :key="item.name">
        <router-link :to = "{name: 'admin', query: {admindashboard: item.query }}"
          class="nav-link"
          :class="{ active: selectedMenu === item.name }"
          @click.prevent="selectMenu(item.name)"
        >
          <i :class="`fa-solid ${item.icon}`"></i>
          {{ item.label }}
        </router-link>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, defineProps, watch } from 'vue'
import { useRoute } from 'vue-router'

defineProps({
  isMobileShow: Boolean // để toggle từ ngoài (mobile)
})

const route = useRoute()
const selectedMenu = ref('Home')

const menuItems = [
  // { name: 'Home', label: 'Trang chủ', icon: '', query: '' },
  { name: 'Dashboard', label: 'Thống kê', icon: 'fa-chart-line', query: 'dashboard' },
  { name: 'Slide', label: 'Slide', icon: 'fa-image', query: 'slides' },
  { name: 'FlashSale', label: 'Flash Sale', icon: 'fa-bolt', query: 'flashsales' },
  { name: 'Orders', label: 'Đơn hàng', icon: 'fa-receipt', query: 'orders' },
  { name: 'Products', label: 'Sản phẩm', icon: 'fa-boxes-packing', query: 'products' },
  { name: 'Customers', label: 'Khách hàng', icon: 'fa-users-line', query: 'customers' },
  { name: 'Category', label: 'Danh mục sản phẩm', icon: 'fa-folder', query: 'categorys'},
  { name: 'Notification', label: 'Quản lý thông báo', icon: 'fa-bell', query: 'notifications'},
]

const selectMenu = (name) => {
  selectedMenu.value = name
}

// Đồng bộ selectedMenu khi query thay đổi
watch(() => route.query.admindashboard, (newQuery) => {
  const matchedItem = menuItems.find(item => item.query === newQuery)
  selectedMenu.value = matchedItem?.name || 'Dashboard'
}, { immediate: true }) // immediate: chạy khi mounted
</script>

<style scoped>
.sidebar {
  width: 260px;
  min-height: 100%;
  padding: 20px;
  position: relative;
  transition: transform 0.3s ease-in-out;
}

/* Mobile: ẩn mặc định */
@media (max-width: 768px) {
  .sidebar {
    position: fixed;
    top: 0;
    left: 0;
    background: #fff;
    z-index: 1050;
    transform: translateX(-100%);
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.15);
  }

  .sidebar.show {
    transform: translateX(0);
  }
}

.nav-link {
  color: #333;
  padding: 10px 12px;
  border-radius: 8px;
  transition: 0.2s;
}

.nav-link:hover {
  background-color: #e7f1ff;
  color: #0d6efd;
}

.nav-link.active {
  background-color: #0d6efd;
  color: white !important;
}
</style>
