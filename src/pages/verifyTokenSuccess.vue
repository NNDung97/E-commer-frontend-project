<script setup>
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '../store/auth'
import { onMounted } from 'vue'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

onMounted(() => {
  const token = route.query.token
  if (token) {
    authStore.loginWithToken(token) // Lưu token vào store/localStorage
    authStore.loadUser()
    router.push('/') // chuyển về trang chủ
  } else {
    alert("Xác minh thất bại hoặc thiếu token.")
  }
})
</script>

<template>
    <h1>hello</h1>
</template>