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
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  console.log("check token",token)

  if (to.meta.requiresAuth && !token) {
    // Nếu chưa đăng nhập → chuyển sang login
    next({ path: '/', query: { redirect: to.fullPath } })
  } else {
    next() // ✅ Cho phép truy cập
  }
})


export default router