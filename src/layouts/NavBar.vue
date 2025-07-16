<script setup lang="ts">
import { ref, computed } from 'vue';
import SearchBoxWithDropdown from '../components/SearchBoxWithDropdown.vue';
import { useAuthStore } from '../store/auth';

const auth = useAuthStore();

// Reactive state
const cartCount = ref(3);
const showLogin = ref(false);

// Computed từ store
const isAuthenticated = computed(() => auth.isLoggedIn);
const user = computed(() => auth.user || { name: 'User' });

// Nếu user không có avatar, generate fallback
const defaultAvatarUrl = computed(() =>
  `https://ui-avatars.com/api/?name=${encodeURIComponent(user.value.name)}&background=ff8c8c&color=fff`
);
</script>

<template>
  <nav class="navbar navbar-expand-lg sticky-top bg-pink">
    <div class="container">
      <!-- Logo -->
      <router-link to="/" class="navbar-brand d-flex align-items-center">
        <img src="/logoCheese.png" height="60" alt="CheeseFamily" />
        <span class="ms-2">CheeseFamily</span>
      </router-link>

      <!-- collapse button trên mobile -->
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#mainNavbarContent"
        aria-controls="mainNavbarContent"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="mainNavbarContent">
        <!-- Search -->
        <div class="mx-auto w-50">
          <SearchBoxWithDropdown />
        </div>

        <!-- Cart & User/Login -->
        <ul class="navbar-nav ms-auto align-items-center">
          <!-- Cart -->
          <li class="nav-item me-3">
            <router-link to="/cart" class="nav-link position-relative">
              <i class="fa-solid fa-cart-shopping fa-lg"></i>
              <span
                class="badge bg-danger rounded-pill position-absolute top-0 start-100 translate-middle"
                v-if="cartCount > 0"
              >{{ cartCount }}</span>
            </router-link>
          </li>

          <!-- Nếu đã đăng nhập: dropdown avatar -->
          <li class="nav-item dropdown">
            <a
              class="nav-link dropdown-toggle d-flex align-items-center"
              href="#"
              role="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              <img
                :src="user.avatar || defaultAvatarUrl"
                class="rounded-circle"
                height="30"
                alt="avatar"
              />
              <span class="ms-2">{{ user.name }}</span>
            </a>
            <ul class="dropdown-menu dropdown-menu-end">
              <li>
                <router-link class="dropdown-item" to="/profile">
                  <i class="fa-solid fa-user me-2"></i> Tài khoản của tôi
                </router-link>
              </li>
              <li>
                <router-link class="dropdown-item" to="/orders">
                  <i class="fa-solid fa-box me-2"></i> Đơn mua
                </router-link>
              </li>
              <li><hr class="dropdown-divider" /></li>
              <li>
                <button class="dropdown-item d-flex align-items-center" @click="auth.logout()">
                  <i class="fa-solid fa-right-from-bracket me-2"></i> Đăng xuất
                </button>
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </div>

    <!-- Login Modal Component -->
    <LoginModal v-model:visible="showLogin" />
  </nav>
</template>

<style scoped>
/* Optional: add transition for smooth dropdown */
.dropdown-enter-active,
.dropdown-leave-active {
  transition: opacity 0.2s;
}
.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
}

.relauser {
  position: relative;
}

.relauser .dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  /* margin-top: 8px; */
  width: 200px;
  background: #fff;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  border-radius: 10px;
  padding: 10px 16px;
  /* z-index: 1000; */
  transform: none !important;
}

.relauser .dropdown ul {
  list-style: none;
  margin: 0;
  padding: 0;
}

.relauser .dropdown li {
  padding: 6px 0;
  font-size: 14px;
  color: #333;
  cursor: pointer;
  white-space: nowrap;
  transition: color 0.2s;
}

.relauser .dropdown li:hover {
  color: #007bff;
}

.badge {
  position: absolute;
  top: 2px;
  right: -5px;
  background-color: white;
  color: rgb(0, 0, 0);
  font-weight: bold;
  padding: 2px 6px;
  border-radius: 50%;
  font-size: 15px;
}
.user-name {
  margin-left: 8px;
  color: #333;
}
#mainNavbar {
  position: sticky;
  top: 0;
  z-index: 9999; /* Đảm bảo nằm trên các phần tử khác */
  background-color: #ffe6ec; /* Giữ màu nền */
  box-shadow: 0 2px 5px rgba(0,0,0,0.1); /* Bóng nhẹ khi dính */
}
.navbar-nav > li.d-flex.gap-4 {
  /* nhóm container chứa 3 phần hỗ trợ, giỏ hàng, user */
  gap: 30px; /* khoảng cách đều */
  margin-left: auto; /* đẩy sang phải */
}

.support {
  font-size: 14px;
  color: #333;
}

.support i {
  color: #ff6783; /* icon màu hồng tươi */
}

.cart {
  font-size: 18px;
  color: #333;
  position: relative;
}

.cart .badge {
  position: absolute;
  top: -6px;
  right: -10px;
  background-color: #ff4747;
  color: white;
  border-radius: 50%;
  padding: 2px 6px;
  font-size: 12px;
}

.user-name {
  color: #333;
  font-weight: 500;
}
</style>