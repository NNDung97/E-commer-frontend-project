<script setup lang="ts">
import router from '../router';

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
            <div class="cart">
            <i class="fa-solid fa-cart-shopping"></i>
            </div>
            <!-- User -->
            <div class="user">
            <i class="fa-solid fa-user-tie"></i>
            </div>
        </div>
    </nav>
</template>