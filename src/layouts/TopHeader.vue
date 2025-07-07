<template>
    <div id="topNavbar" class="topbar text-center">
        <div class="container d-flex justify-content-between">
            <div>
            <a href="#" class="text-black text-decoration-none underline">Tin tức</a>
            |
            <a href="#" class="text-black text-decoration-none underline">Liên hệ</a>
            |
            <a href="#" class="text-black text-decoration-none underline">Quảng cáo</a>
            </div>
            <div>
                <a class="login text-black text-decoration-none underline" @click="showLogin = true">Đăng nhập</a>
                <LoginModal v-if="showLogin" @close="showLogin = false" />
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import LoginModal from '../components/login.vue'

const showLogin = ref(false)

</script>

<style scoped>
#topNavbar {
    background-color: #f8f9fa;
    padding: 10px 0;
}
.login {
    cursor: pointer;
    text-decoration: none;
}
.login:hover {
    text-decoration: underline;
}
</style>