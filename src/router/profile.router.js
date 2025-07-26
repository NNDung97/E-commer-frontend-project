import profile from '../pages/profile.vue'

const routes = [
    {
        path: '/profile',
        component: profile,
        meta: { requiresAuth: true } 
    }
]

export default routes