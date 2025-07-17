import { createApp } from 'vue'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap'
import './assets/app.css'
import './assets/auth.css'
import App from './App.vue'
import router from './router'
import { createPinia } from 'pinia'
import { useAuthStore } from './store/auth'
import vue3GoogleLogin from 'vue3-google-login'

const app = createApp(App)
app.use(router)
const pinia = createPinia()
app.use(pinia)
app.use(vue3GoogleLogin, {
  clientId: import.meta.env.VITE_YOUR_GOOGLE_CLIENT_ID
})
app.mount('#app')

const authStore = useAuthStore()
authStore.loadUser()