import {createRouter, createWebHistory} from 'vue-router'
import homeRouters from './home.router'
import forgotPasswordRouters from './forgotpassword.router'
import cartRouters from './cart.router'
import profileRouters from './profile.router'

const routes = [
  ...homeRouters,
  ...forgotPasswordRouters,
  ...cartRouters,
  ...profileRouters
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router