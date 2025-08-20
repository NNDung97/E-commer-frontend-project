import {createRouter, createWebHistory} from 'vue-router'
import homeRouters from './home.router'
import forgotPasswordRouters from './forgotpassword.router'
import cartRouters from './cart.router'
import profileRouters from './profile.router'
import adminRouters from './admin.router'
import chinhSachRouter from './chinhsach.router'
import productItem from './product-item.router'
import verifyOTP from './verifyToken.router'
import verifyTokenSuccess from './verifyTokenSuccess.router'
import adminlogin from './adminlogin.router'
import collections from './categoryitem.router'
import forbidden from './403.router'

const routes = [
  ...homeRouters,
  ...forgotPasswordRouters,
  ...cartRouters,
  ...profileRouters,
  ...adminRouters,
  ...chinhSachRouter,
  ...productItem,
  ...verifyOTP,
  ...verifyTokenSuccess,
  ...adminlogin,
  ...collections,
  ...forbidden
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  const user = JSON.parse(localStorage.getItem('user'))

  if (to.meta.requiresAuth && !token) {
    // Nếu chưa đăng nhập → chuyển sang login
    next({ path: '/', query: { redirect: to.fullPath } })
    } 
  else if (to.meta.role && user?.userrole !== to.meta.role) {
    next({ name: '403' })
  } else {
    next() // ✅ Cho phép truy cập
  }
})


export default router