import admin from '../pages/admin.vue';

const routes = [
    {
        path: '/admin',
        component: admin
        // children: [
        //     { path: '', component: Dashboard },
        //     { path: 'products', component: Products },
        //     { path: 'orders', component: Orders }
        // ]
    }
];

export default routes;