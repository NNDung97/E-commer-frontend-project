<script setup lang="ts">
// import router from '../router';
import { ref } from 'vue';
const showMenu = ref(false);
const cartCount = ref(3)
</script>

<template>
    <nav id="mainNavbar" class="navbar navbar-expand-lg main-navbar">
        <div class="container d-flex align-items-center">
            <!-- Logo -->
            <router-link to="/" class="navbar-brand">
            <img src="/logoCheese.png" alt="Logo" style="height: 60px;" />
            <span class="ms-2">CheeseFamily Shop</span>
            </router-link>

            <!-- Nhóm các menu vào 1 thẻ -->
            <div class="collapse navbar-collapse" id="navbarSupportedContent">
            <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                <li class="nav-item nav-hover underline ms-4">
                <router-link to="/" class="nav-link active" aria-current="page" >TRANG CHỦ</router-link>
                </li>
                <li class="nav-item nav-hover underline dropdown ms-4">
                <a
                    class="nav-link dropdown-toggle"
                    href="#"
                    role="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                >
                    SẢN PHẨM
                </a>
                <ul class="dropdown-menu">
                    <li>
                    <a class="dropdown-item d-flex align-items-center" href="#">
                        <i class="fa-solid fa-can-food"></i>
                        <p class="ms-4">BÁCH HOÁ ONLINE</p>
                    </a>
                    </li>
                    <li>
                    <hr class="dropdown-divider" />
                    </li>
                    <li>
                    <a class="dropdown-item d-flex align-items-center" href="#">
                        <i class="fa-solid fa-book-sparkles"></i>
                        <p class="ms-4">VĂN PHÒNG PHẨM</p>
                    </a>
                    </li>
                    <li>
                    <hr class="dropdown-divider" />
                    </li>
                    <li>
                    <a class="dropdown-item d-flex align-items-center" href="#">
                        <i class="fa-solid fa-store"></i>
                        <p class="ms-4">MỸ PHẨM VÀ LÀM ĐẸP</p>
                    </a>
                    </li>
                    <li>
                    <hr class="dropdown-divider" />
                    </li>
                    <li>
                    <a class="dropdown-item d-flex align-items-center" href="#">
                        <i class="fa-solid fa-box-open"></i>
                        <p class="ms-4">SẢN PHẨM KHÁC</p>
                    </a>
                    </li>
                </ul>
                </li>
                <li class="nav-item nav-hover underline ms-4">
                <a class="nav-link active" aria-current="page" href="#">HỖ TRỢ</a>
                </li>
            </ul>
            </div>

            <!-- Search Box -->
            <div class="search-box">
            <input type="text" placeholder="Tìm kiếm..." />
            <i class="fas fa-search"></i>
            </div>
            <!-- Cart -->
            <router-link to="/cart" class="cart">
                <i class="fa-solid fa-cart-shopping"></i>
                <span class="badge" v-if="cartCount > 0">{{ cartCount }}</span>
            </router-link>
            <!-- User -->
            <div class="relative relauser" 
                @mouseenter="showMenu = true"
                @mouseleave="showMenu = false"
                >
                <router-link to="/profile" class="">
                <!-- ICON: chỉ xoay icon -->
                <!-- <i
                    class="user fa-solid fa-user-tie text-xl transition-transform duration-300"
                    :class="{ showMenu }"
                ></i> -->
                <img
                    class="avatar"
                    src="https://ui-avatars.com/api/?name=Nguyen+A&background=ff8c8c&color=fff"
                    alt="avatar" :class="{ showMenu }"
                />
                <span class="user-name">Nguyen A</span>
                </router-link>
                <!-- DROPDOWN: KHÔNG bị xoay -->
                <div v-if="showMenu" class="dropdown">
                    <ul class="space-y-2 text-sm text-gray-800">
                    <li class="hover:text-blue-600 cursor-pointer">
                        <router-link to="/profile" class="flex items-center gap-2">
                            <i class="fa-solid fa-user"></i>&nbsp;Tài Khoản Của Tôi
                        </router-link>
                    </li>
                    <li class="hover:text-blue-600 cursor-pointer">
                        <router-link to="/" class="flex items-center gap-2">
                            <i class="fa-solid fa-box"></i>&nbsp;Đơn Mua
                        </router-link>
                    </li>
                    <li class="hover:text-blue-600 cursor-pointer">
                        <router-link to="/" class="flex items-center gap-2">
                            <i class="fa-solid fa-right-from-bracket"></i>&nbsp;Đăng Xuất
                        </router-link>
                    </li>
                    </ul>
                </div>
            </div>
        </div>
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
</style>