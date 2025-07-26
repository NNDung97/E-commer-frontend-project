<script setup>
// import Home from './components/Home.vue'
import Home from './pages/home.vue'
import router from './router';
import { onMounted } from 'vue'
import { useAuthStore } from './store/auth'

const auth = useAuthStore()

onMounted(() => {
  auth.loadUser()
})
</script>

<template>
  <router-view/>
</template>
