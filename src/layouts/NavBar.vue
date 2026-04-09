<template>
  <div class="header-wrapper" :class="{ shrink: isShrink }">
    <header>
      <nav class="top-navbar d-none d-lg-block">
        <div class="container-fluid d-flex justify-content-around py-2">
          <div class="d-flex align-items-center">
            <a href="/" class="text-dark text-decoration-none underline">Tin tức</a>
            <span class="mx-2">|</span>
            <a href="/" class="text-dark text-decoration-none underline">Liên hệ</a>
            <span class="mx-2">|</span>
            <a href="/" class="text-dark text-decoration-none underline">Quảng cáo</a>
          </div>
          <div class="ms-4 d-flex align-items-center">
            <span class="me-4">Hotline: <a href="tel:1900 636 648" class="text-decoration-none text-dark">1900 636 648</a></span>
            <span>Email: <a href="mailto:info@cheehouse.com" class="text-decoration-none text-dark">info@cheehouse.com</a></span>
          </div>
        </div>
      </nav>

      <nav class="navbar main-header-navbar navbar-expand-lg shadow-sm">
        <div class="container d-flex justify-content-between align-items-center">
          <button class="navbar-toggler me-auto" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbarContent" aria-controls="mainNavbarContent" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
          </button>

          <router-link to="/" class="navbar-brand mx-auto">
            <img src="/images/logo.png" alt="CheeHouse" class="logo-img" />
          </router-link>

          <div class="d-none d-lg-block w-50 mx-lg-auto">
            <SearchBoxWithDropdown />
          </div>

          <div class="d-flex align-items-center ms-auto">
            <ul class="navbar-nav flex-row">
              <li v-if="!isAuthenticated" class="nav-item">
                <a class="nav-link" @click="showLogin = true">
                  <i class="fa-solid fa-user fa-lg"></i>
                </a>
              </li>
              <li v-else class="nav-item dropdown">
                <a class="nav-link" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  <img :src="user.avatar || defaultAvatarUrl" class="rounded-circle" height="30" alt="avatar" />
                  <span class="user-name d-none d-lg-inline">{{ displayName }}</span>
                </a>
                <ul class="dropdown-menu dropdown-menu-end">
                  <li><router-link class="dropdown-item" to="/profile"><i class="fa-solid fa-user me-2"></i> Tài khoản của tôi</router-link></li>
                  <li v-if="user.userrole === 'admin'"><router-link class="dropdown-item" to="/admin"><i class="fa-solid fa-user-shield me-2"></i> Quản trị</router-link></li>
                  <li><router-link class="dropdown-item" to="/orders"><i class="fa-solid fa-box me-2"></i> Đơn mua</router-link></li>
                  <li><hr class="dropdown-divider" /></li>
                  <li><button class="dropdown-item" @click="logout"><i class="fa-solid fa-right-from-bracket me-2"></i> Đăng xuất</button></li>
                </ul>
              </li>
              <li class="nav-item cart">
                <router-link to="/cart" class="nav-link position-relative">
                  <i class="fa-solid fa-cart-shopping fa-lg"></i>
                  <span class="badge" v-if="cartCount > 0">{{ cartCount }}</span>
                </router-link>
              </li>
            </ul>
          </div>

          <div class="collapse navbar-collapse" id="mainNavbarContent">
            <ul class="navbar-nav align-items-start">
              <li v-if="!isAuthenticated" class="nav-item d-lg-none w-100 mb-2 px-3">
                <a class="nav-link d-flex align-items-center" @click="showLogin = true">
                  <i class="fa-solid fa-user fa-lg me-2"></i>
                  <span class="fw-bold">ĐĂNG NHẬP</span>
                </a>
              </li>
              <li class="nav-item d-lg-none accordion-like">
                <a class="nav-link dropdown-toggle" href="#" data-bs-toggle="collapse" data-bs-target="#collapseProduct" aria-expanded="false" aria-controls="collapseProduct">
                  DANH MỤC SẢN PHẨM
                </a>
                <ul class="list-unstyled collapse" id="collapseProduct">
                  <li><a class="dropdown-item" href="/">Sản phẩm 1</a></li>
                  <li><a class="dropdown-item" href="/">Sản phẩm 2</a></li>
                </ul>
              </li>
              <li class="nav-item d-lg-none"><a class="nav-link" href="/">SẢN PHẨM MỚI</a></li>
              <li class="nav-item d-lg-none accordion-like">
                <a class="nav-link dropdown-toggle" href="#" data-bs-toggle="collapse" data-bs-target="#collapseChee" aria-expanded="false" aria-controls="collapseChee">
                  CHEE BEAUTY
                </a>
                <ul class="list-unstyled collapse" id="collapseChee">
                  <li><a class="dropdown-item" href="/">Mỹ phẩm 1</a></li>
                  <li><a class="dropdown-item" href="/">Mỹ phẩm 2</a></li>
                </ul>
              </li>
              <li class="nav-item d-lg-none"><a class="nav-link hot-deal" href="/">💖 DEAL HOT DƯỚI 100K 💖</a></li>
              <li class="nav-item d-lg-none accordion-like">
                <a class="nav-link dropdown-toggle" href="#" data-bs-toggle="collapse" data-bs-target="#collapseNews" aria-expanded="false" aria-controls="collapseNews">
                  TIN TỨC
                </a>
                <ul class="list-unstyled collapse" id="collapseNews">
                  <li><a class="dropdown-item" href="/">Tin tức A</a></li>
                  <li><a class="dropdown-item" href="/">Tin tức B</a></li>
                </ul>
              </li>
              <li class="nav-item d-lg-none"><a class="nav-link" href="/">TRA CỨU ĐƠN HÀNG</a></li>
            </ul>
          </div>
        </div>
      </nav>

      <nav class="secondary-navbar d-none d-lg-block">
        <div class="container-fluid">
          <ul class="nav justify-content-center align-items-center">
            <li class="nav-item me-4"><a class="nav-link" href="#">DANH MỤC SẢN PHẨM</a></li>
            <li class="nav-item me-4"><a class="nav-link" href="#">SẢN PHẨM MỚI</a></li>
            <li class="nav-item dropdown me-4" @mouseover="showCheeDropdown = true" @mouseleave="showCheeDropdown = false">
              <a class="nav-link dropdown-toggle" href="#" id="cheeDropdown">CHEE BEAUTY</a>
              <ul class="dropdown-menu" :class="{ show: showCheeDropdown }" aria-labelledby="cheeDropdown">
                <li><a class="dropdown-item" href="#">Mỹ phẩm 1</a></li>
                <li><a class="dropdown-item" href="#">Mỹ phẩm 2</a></li>
              </ul>
            </li>
            <li class="nav-item me-4"><a class="nav-link hot-deal" href="#">💖 DEAL HOT DƯỚI 100K 💖</a></li>
            <li class="nav-item dropdown me-4" @mouseover="showNewsDropdown = true" @mouseleave="showNewsDropdown = false">
              <a class="nav-link dropdown-toggle" href="#" id="newsDropdown">TIN TỨC</a>
              <ul class="dropdown-menu" :class="{ show: showNewsDropdown }" aria-labelledby="newsDropdown">
                <li><a class="dropdown-item" href="#">Tin tức A</a></li>
                <li><a class="dropdown-item" href="#">Tin tức B</a></li>
              </ul>
            </li>
            <li class="nav-item"><a class="nav-link" href="#">TRA CỨU ĐƠN HÀNG</a></li>
          </ul>
        </div>
      </nav>
    </header>
  </div>
  <div class="header-spacer"></div>

  <LoginModal v-if="showLogin" @close="showLogin = false" />
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import SearchBoxWithDropdown from '../components/SearchBoxWithDropdown.vue';
import LoginModal from '../components/login.vue';
import { useAuthStore } from '../store/auth';
import { useRouter } from 'vue-router';
import { getFullImageUrl } from '../utils/index';

const auth = useAuthStore();
const router = useRouter();
const cartCount = ref(0);
const showLogin = ref(false);
const isAuthenticated = computed(() => auth.isLoggedIn);
const user = computed(() => auth.user || { name: 'User' });
const refreshtoken = localStorage.getItem('refreshtoken');

// Dropdown controls for Desktop
const showCheeDropdown = ref(false);
const showNewsDropdown = ref(false);

// Scroll shrink effect
const isShrink = ref(false);
const handleScroll = () => {
  isShrink.value = window.scrollY > 50;
};
onMounted(() => {
  window.addEventListener('scroll', handleScroll);
});
onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});

const displayName = computed(() => {
  return auth.user?.displayname || user.value.name || auth.user?.username || 'User';
});

const defaultAvatarUrl = computed(() => {
  if (auth.user?.avatar_url) {
    return getFullImageUrl(auth.user.avatar_url);
  }
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(displayName.value)}&background=ff8c8c&color=fff`;
});

const logout = () => {
  auth.logout(refreshtoken);
  router.push('/');
};
</script>

<style scoped>
/* Biến CSS để quản lý chiều cao header linh hoạt */
:root {
  --header-height: 140px;
}

/* Wrapper giữ nguyên cả header dính trên top */
.header-wrapper {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1050;
  transition: all 0.3s ease;
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.header-wrapper.shrink {
  --header-height: 80px;
  
  .top-navbar {
    display: none !important;
  }

  .main-header-navbar {
    padding: 8px 0;
  }

  .logo-img {
    width: 90px;
  }
}

/* Spacer để nội dung không bị che khuất bởi header fixed */
.header-spacer {
  height: var(--header-height);
}

/* Top Navbar */
.top-navbar {
  background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
}

.top-navbar a {
  color: var(--color-text-light) !important;
  font-size: 0.875rem;
  font-weight: 500;
  padding: 0 !important;
  transition: var(--transition-fast);
}

.top-navbar a:hover {
  color: var(--color-accent-yellow) !important;
  text-decoration: underline;
}

.top-navbar .mx-2 {
  color: rgba(255, 255, 255, 0.5);
}

/* Main Navbar */
.main-header-navbar {
  background-color: var(--color-background-light);
  padding: 12px 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  transition: all 0.3s ease;
  border-bottom: 2px solid var(--color-primary-light);
}

.logo-img {
  width: 120px;
  height: auto;
  display: block;
  transition: all 0.3s ease;
}

/* Secondary Navbar */
.secondary-navbar {
  background: linear-gradient(135deg, var(--color-primary-dark) 0%, var(--color-primary) 100%);
  padding: 12px 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.secondary-navbar .nav-link {
  font-weight: 600;
  font-size: 0.925rem;
  color: var(--color-text-light) !important;
  padding: 8px 16px !important;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  transition: var(--transition-smooth);
  position: relative;
}

.secondary-navbar .nav-link::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 50%;
  width: 0;
  height: 2px;
  background-color: var(--color-accent-yellow);
  transition: width 0.3s ease, left 0.3s ease;
}

.secondary-navbar .nav-link:hover::after {
  width: 60%;
  left: 20%;
}

.secondary-navbar .nav-link:hover {
  color: var(--color-accent-yellow) !important;
}

.secondary-navbar .nav-link.hot-deal {
  font-weight: bold;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}

/* Dropdown animation */
.dropdown-menu {
  display: block;
  visibility: hidden;
  opacity: 0;
  transform: translateY(10px);
  transition: visibility 0.3s, opacity 0.3s ease, transform 0.3s ease;
  background-color: var(--color-background-white);
  border: 1px solid var(--color-background-grey-dark);
  border-radius: var(--border-radius-medium);
  box-shadow: var(--box-shadow-medium);
}

.dropdown-menu.show {
  visibility: visible;
  opacity: 1;
  transform: translateY(0);
}

.dropdown-item {
  color: var(--color-text-dark) !important;
  font-weight: 500;
  transition: var(--transition-fast);
  border-left: 3px solid transparent;
  padding: 10px 16px !important;
}

.dropdown-item:hover {
  background-color: var(--color-primary-light);
  border-left-color: var(--color-primary);
  color: var(--color-primary) !important;
}

/* Common */
.nav-link i {
  color: var(--color-primary);
  transition: var(--transition-fast);
}

.navbar-nav .nav-link:hover i {
  color: var(--color-accent-yellow);
  transform: scale(1.1);
}

.cart .badge {
  position: absolute;
  top: 0;
  right: 5px;
  background-color: var(--color-danger);
  color: white;
  border-radius: 50%;
  padding: 2px 6px;
  font-size: 0.75rem;
  font-weight: 700;
  animation: badge-pulse 2s infinite;
}

@keyframes badge-pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.2); }
}

.user-name {
  margin-left: 8px;
  font-weight: 600;
  color: var(--color-text-dark);
}

/* Search box styling */
.nav-item.dropdown .rounded-circle {
  border: 2px solid var(--color-primary);
  transition: var(--transition-fast);
}

.nav-item.dropdown .rounded-circle:hover {
  border-color: var(--color-accent-yellow);
  box-shadow: 0 0 8px rgba(0, 150, 199, 0.3);
}

/* Responsive */
@media (max-width: 991.98px) {
  :root {
    --header-height: 100px;
  }

  .header-wrapper.shrink {
    --header-height: 70px;
  }

  .main-header-navbar {
    padding: 8px 0;
    height: auto;
  }

  .logo-img {
    width: 100px;
  }

  .main-header-navbar .navbar-collapse {
    position: fixed;
    top: 100px;
    left: 0;
    right: 0;
    bottom: 0;
    width: 100%;
    height: calc(100vh - 100px);
    background: white;
    overflow-y: auto;
    padding: 15px;
    z-index: 1049;
    border-top: 1px solid var(--color-background-grey);
  }

  .main-header-navbar .navbar-nav {
    flex-direction: column;
    align-items: flex-start;
  }

  .main-header-navbar .nav-item {
    width: 100%;
    margin-right: 0 !important;
    padding: 8px 0;
  }

  .main-header-navbar .nav-link {
    display: flex;
    align-items: center;
    color: var(--color-text-dark) !important;
    font-weight: 500;
  }

  .main-header-navbar .nav-link i {
    margin-right: 10px;
    color: var(--color-primary) !important;
  }

  .user-name {
    display: block !important;
  }

  .cart .badge {
    position: static;
    margin-left: 10px;
  }

  .navbar-toggler {
    border-color: var(--color-primary);
  }

  .navbar-toggler-icon {
    background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3e%3cpath stroke='rgba(0, 180, 216, 0.7)' stroke-linecap='round' stroke-miterlimit='10' stroke-width='2' d='M4 7h22M4 15h22M4 23h22'/%3e%3c/svg%3e");
  }

  /* Mobile collapse link styling */
  .accordion-like a.nav-link.dropdown-toggle {
    padding: 10px 0 !important;
  }

  .accordion-like .collapse {
    padding-left: 20px;
  }

  .accordion-like .dropdown-item {
    background-color: var(--color-background-grey);
    border-radius: var(--border-radius-soft);
    margin: 4px 0;
  }
}
</style>