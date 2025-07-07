<template>
    <div class="layout">
        <TopHeader />
        <NavBar />
        <div class="content container mt-5">
            <div class="row">
                <div class="col-md-4">
                    <h3>Thông tin cá nhân</h3>
                    <p>Tên: Nguyễn Văn A</p>
                    <p>Email: nguyen@example.com</p>
                </div>
                <div class="col-md-8">
                    <Orders />
                </div>
            </div>
        </div>
        <Footer />
    </div>
</template>

<script setup>
import { ref } from 'vue'
import TopHeader from '../layouts/TopHeader.vue';
import NavBar from '../layouts/NavBar.vue';
import Footer from '../layouts/Footer.vue';
import Orders from '../components/orders.vue';
</script>

<style scoped>
.layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.content {
  flex: 1;
}
</style>