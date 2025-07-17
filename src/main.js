import { createApp } from 'vue'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap'
import './assets/app.css'
import './assets/auth.css'
import App from './App.vue'
import router from './router'
import { createPinia } from 'pinia'
import GoogleLogin from 'vue3-google-login'

const app = createApp(App)
app.use(router)
const pinia = createPinia()
app.use(pinia)
app.use(GoogleLogin, {
  clientId: '800894947726-ji8rnmelre800g6ml5f5tsjppkrb9e6i.apps.googleusercontent.com',
  autoLogin: false, // hoặc true nếu muốn tự đăng nhập
  uxMode: 'redirect',   // hoặc 'redirect'
  scope: 'email profile openid'
})
app.mount('#app')