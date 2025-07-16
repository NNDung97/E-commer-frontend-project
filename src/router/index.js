import {createRouter, createWebHistory} from 'vue-router'
import homeRouters from './home.router'
import forgotPasswordRouters from './forgotpassword.router'
import cartRouters from './cart.router'
import profileRouters from './profile.router'
import adminRouters from './admin.router'
import chinhSachRouter from '../router/chinhsach.router'
import productItem from '../router/product-item.router'

const routes = [
  ...homeRouters,
  ...forgotPasswordRouters,
  ...cartRouters,
  ...profileRouters,
  ...adminRouters,
  ...chinhSachRouter,
  ...productItem
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router