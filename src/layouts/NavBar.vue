<template>
  <!-- Top Header -->
  <div id="topNavbar" class="topbar text-center">
    <div class="container d-flex justify-content-between align-items-center">
      <div>
        <a href="#" class="text-black text-decoration-none underline">Tin tức</a>
        <span class="mx-2">|</span>
        <a href="#" class="text-black text-decoration-none underline">Liên hệ</a>
        <span class="mx-2">|</span>
        <a href="#" class="text-black text-decoration-none underline">Quảng cáo</a>
      </div>
      <div>
        <!-- <a
          v-if="!isAuthenticated"
          class="login text-black text-decoration-none underline"
          @click="showLogin = true"
        >
          Đăng nhập
        </a> -->
        <span v-if="isAuthenticated" class="greeting">
          Xin chào, {{ displayName }}
        </span>
        <!-- <LoginModal
          v-model:visible="showLogin"
          @login-success="onLoginSuccess"
        /> -->
      </div>
    </div>
  </div>

  <!-- Navbar chính -->
  <nav
    id="mainNavbar"
    class="navbar navbar-expand-lg"
    style="top: 40px;"
  >
    <div class="container">
      <!-- Logo -->
      <router-link to="/" class="navbar-brand d-flex align-items-center ms-4">
        <img src="/images/logo.png" alt="CheeHouse" class="logo-img" />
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
        <ul class="navbar-nav ms-auto align-items-center" style="display: flex;flex-direction: row;">
          <!-- Cart -->
          <li class="nav-item me-3 cart">
            <router-link to="/cart" class="nav-link position-relative">
              <i class="fa-solid fa-cart-shopping fa-lg"></i>
              <span
                class="badge"
                v-if="cartCount > 0"
              >{{ cartCount }}</span>
            </router-link>
          </li>

          <!-- Dropdown avatar khi đã đăng nhập -->
          <li v-if="!isAuthenticated" class="nav-item me-3 user" @click="showLogin = true">
            <div class="nav-link position-relative">
              <i class="fa-solid fa-user fa-lg"></i>
            </div>
          </li>
          <li v-else class="nav-item dropdown relauser">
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
              <span class="user-name">{{ displayName }}</span>
            </a>
            <ul class="dropdown-menu dropdown-menu-end">
              <li>
                <router-link class="dropdown-item" to="/profile">
                  <i class="fa-solid fa-user me-2"></i> Tài khoản của tôi
                </router-link>
              </li>
              <li v-if="user.userrole === 'admin'">
                <router-link class="dropdown-item" to="/admin">
                  <i class="fa-solid fa-user-shield me-2"></i> Quản trị
                </router-link>
              </li>
              <li>
                <router-link class="dropdown-item" to="/orders">
                  <i class="fa-solid fa-box me-2"></i> Đơn mua
                </router-link>
              </li>
              <li><hr class="dropdown-divider" /></li>
              <li>
                <button class="dropdown-item d-flex align-items-center" @click="logout">
                  <i class="fa-solid fa-right-from-bracket me-2"></i> Đăng xuất
                </button>
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </div>
  </nav>

  <!-- Navbar phụ -->
  <nav id="secondaryNavbar">
    <div class="container-fluid">
      <ul class="nav justify-content-center align-items-center">
        <li class="nav-item me-4">
          <button class="btn btn-link text-white p-0">
            <i class="fas fa-bars fa-lg"></i>
          </button>
        </li>
        <li class="nav-item me-4">
          <a class="nav-link text-white" href="#">DANH MỤC SẢN PHẨM</a>
        </li>
        <li class="nav-item me-4">
          <a class="nav-link text-white" href="#">SẢN PHẨM MỚI</a>
        </li>
        <li class="nav-item dropdown me-4">
          <a class="nav-link dropdown-toggle text-white" href="#" id="cheeDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            CHEE BEAUTY
          </a>
          <ul class="dropdown-menu" aria-labelledby="CheeDropdown">
            <li><a class="dropdown-item" href="#">Mỹ phẩm 1</a></li>
            <li><a class="dropdown-item" href="#">Mỹ phẩm 2</a></li>
          </ul>
        </li>
        <li class="nav-item me-4">
          <a class="nav-link text-white" href="#">💖 DEAL HOT DƯỚI 100K 💖</a>
        </li>
        <li class="nav-item dropdown me-4">
          <a class="nav-link dropdown-toggle text-white" href="#" id="newsDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            TIN TỨC
          </a>
          <ul class="dropdown-menu" aria-labelledby="newsDropdown">
            <li><a class="dropdown-item" href="#">Tin tức A</a></li>
            <li><a class="dropdown-item" href="#">Tin tức B</a></li>
          </ul>
        </li>
        <li class="nav-item">
          <a class="nav-link text-white" href="#">TRA CỨU ĐƠN HÀNG</a>
        </li>
      </ul>
    </div>
  </nav>

  <!-- Nội dung chính -->
  <!-- <div class="main-content">
    <router-view />
  </div> -->
  <!-- Login Modal Component -->
  <LoginModal v-if="showLogin" @close="showLogin = false" />
</template>

<script setup>
import { ref, computed } from 'vue'
import SearchBoxWithDropdown from '../components/SearchBoxWithDropdown.vue'
import LoginModal from '../components/login.vue'
import { useAuthStore } from '../store/auth'
import { useRouter } from 'vue-router'
import { getFullImageUrl } from '../utils/index'

const auth = useAuthStore()
const router = useRouter()
const cartCount = ref(0)
const showLogin = ref(false)
const isAuthenticated = computed(() => auth.isLoggedIn)
const user = computed(() => auth.user || { name: 'User' })

const refreshtoken = localStorage.getItem('refreshtoken')


// Tên hiển thị ưu tiên displayname hoặc name hoặc username
const displayName = computed(() => {
  return auth.user?.displayname || user.value.name || auth.user?.username || 'User'
})

// Avatar fallback nếu không có
const defaultAvatarUrl = computed(() => {
  if (auth.user?.avatar_url) {
    return getFullImageUrl(auth.user.avatar_url);
  }
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(displayName.value)}&background=ff8c8c&color=fff`;
})

const logout = () => {
  auth.logout(refreshtoken)
  router.push('/')
}
</script>

<style scoped>
/* Top header fixed */
#topNavbar {
  position: fixed;
  top: 0;
  width: 100%;
  z-index: 1040;
  background-color: #f8f9fa;
  padding: 8px 0;
}

/* Navbar chính fixed */
#mainNavbar {
  position: fixed;
  top: 40px;
  width: 100%;
  z-index: 1030;
  background-color: #FEEDEE;
}

/* Navbar phụ sticky dưới navbar chính */
#secondaryNavbar {
  margin-top: 186px; 
  background-color: #F999B7;
}

/* Đệm margin cho nội dung chính */
.main-content {
  margin-top: 152px;
}

/* Phóng to logo */
.logo-img {
  width: 120px;
  height: auto;
  display: block;
}

/* Hiệu ứng dropdown */
.dropdown-enter-active,
.dropdown-leave-active {
  transition: opacity 0.2s;
}
.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
}

/* Dropdown user */
.relauser { position: relative; }
.relauser .dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  width: 200px;
  background: #fff;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  border-radius: 10px;
  padding: 10px 16px;
}
.relauser .dropdown li:hover { color: #007bff; }

/* Badge */
.badge {
  position: absolute;
  top: 2px;
  right: -5px;
  font-weight: bold;
  border-radius: 50%;
}
.cart .badge {
  background-color: #ff4747;
  color: white;
}

/* Link menu */
.nav-link {
  font-weight: 500;
  /* text-transform: uppercase; */
  font-size: 0.9rem;
}
.nav-link:hover { opacity: 0.8; }
.user-name{
  margin: 2px 0 0 5px;
}
</style>