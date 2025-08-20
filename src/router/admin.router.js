import admin from '../pages/admin.vue';

const routes = [
    {
        path: '/admin',
        name: 'admin',
        component: admin,
         meta: { requiresAuth: true, role: 'admin' }
        // children: [
        //     { path: '', component: Dashboard },
        //     { path: 'products', component: Products },
        //     { path: 'orders', component: Orders }
        // ]
    }
];

export default routes;