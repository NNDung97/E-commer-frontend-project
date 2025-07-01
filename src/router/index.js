import {createRouter, createWebHistory} from 'vue-router'
import homeRouters from './home.routers'

const routes = [
  ...homeRouters,
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router