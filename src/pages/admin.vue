<template>
  <div class="admin-layout">
    <!-- <NavBar /> -->
     <header>
        <div class="admin-mobile-navbar">
            <div class="mobile-toggle" @click="toggleSidebar"><i class="fa-solid fa-bars"></i></div>
            <div class="mobile-logo"><img src="/images/logo.png" alt="CheeHouse" class="logo-img" />CheeHouse</div>
        </div>
     </header>

    <div class="main-body d-flex">
        
        <div
            v-if="showSidebar"
            class="overlay d-md-none"
            @click="showSidebar = false"
        ></div>
        <Sidebar @toggle-sidebar="toggleSidebar" class="sidebar" :isMobileShow="showSidebar" />

        <div class="content flex-grow-1 p-4">
            <component :is="currentComponent" />
            <!-- <DashBoard v-if="current === 'dashboard'"/>
            <slideManager v-else-if="current === 'slide'"/> -->
        </div>
    </div>

    <!-- <Footer /> -->
  </div>
</template>

<script setup>
import { ref, watch, computed } from 'vue'
import { useRoute } from 'vue-router';
import NavBar from '../layouts/NavBar.vue'
import Sidebar from '../layouts/AdminSideBar.vue'
import Footer from '../layouts/Footer.vue'
import DashBoard from '../layouts/admindashboard.vue'
import slideManager from '../layouts/slideManager.vue';
import CategoryManager from '../layouts/CategoryManager.vue';
import CustomerManager from '../layouts/CustomerManager.vue';
import FlashSaleManager from '../layouts/FlashSaleManager.vue';
import ProductsManager from '../layouts/ProductsManager.vue';
import NotificationManagement from '../layouts/NotificationManagement.vue';

const route = useRoute();
const current = ref(route.query.admindashboard || 'dashboard');
watch(() => route.query.admindashboard, (newVal) => {
    current.value = newVal || '';
});

const currentComponent = computed(() => {
  return current.value === 'dashboard' ? DashBoard
       : current.value === 'slides' ? slideManager
       : current.value === 'categorys' ? CategoryManager
       : current.value === 'customers' ? CustomerManager
       : current.value === 'flashsales' ? FlashSaleManager
       : current.value === 'products' ? ProductsManager
       : current.value === 'notifications' ? NotificationManagement
       : null
})

const showSidebar = ref(false)
const toggleSidebar = () => showSidebar.value = !showSidebar.value
</script>

<style scoped>
.admin-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

/* phần main giữa navbar và footer */
.main-body {
    display: flex;
    flex: 1;
}

/* Sidebar và content sẽ kéo dài theo chiều cao của nội dung */
.sidebar {
  min-width: 260px;
  background: #f8f9fa;
}
.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.2);
  z-index: 1049;
}
.admin-mobile-navbar{
    display: none;
}
@media (max-width: 768px) {
.admin-mobile-navbar{
    display: flex;
}
.mobile-toggle{
    margin: 15px;   
}
.mobile-logo{
    margin: auto;
}
.mobile-logo img{
    width: 50px;
    height: 50px;
}
}
</style>
