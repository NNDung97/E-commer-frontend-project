<template>
  <div id="topNavbar" class="topbar text-center">
    <div class="container d-flex justify-content-between">
      <div>
        <a href="#" class="text-black text-decoration-none underline">Tin tức</a> |
        <a href="#" class="text-black text-decoration-none underline">Liên hệ</a> |
        <a href="#" class="text-black text-decoration-none underline">Quảng cáo</a>
      </div>
      <div>
        <!-- nếu chưa login thì show login -->
        <a
          v-if="!isLoggedIn"
          class="login text-black text-decoration-none underline"
          @click="showLogin = true"
        >
          Đăng nhập
        </a>

        <!-- nếu đã login thì show greeting -->
        <span v-else class="greeting">
          Xin chào, {{ displayName }}
        </span>

        <LoginModal
          v-if="showLogin"
          @close="showLogin = false"
          @login-success="onLoginSuccess"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import LoginModal from '../components/login.vue'
import { useAuthStore } from '../store/auth'

// store auth
const authStore = useAuthStore();
const user = authStore.user;

// chỉ cần show/hide login modal
const showLogin = ref(false)

// derive trực tiếp từ store
const isLoggedIn = computed(() => !!authStore.user?.id)
const displayName = computed(() => authStore.user?.displayname || authStore.user?.username || '')

// khi LoginModal emit sự kiện login-success (với payload userData), gọi action trong store
function onLoginSuccess(userData) {
  authStore.setUser(userData)    // hoặc action login trong store
  showLogin.value = false
}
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
.greeting {
  font-weight: 500;
  color: #333;
}
</style>
