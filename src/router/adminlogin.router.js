import adminlogin from '../pages/adminlogin.vue';

const routes = [
    {
        path: '/adminlogin',
        name: 'adminlogin',
        component: adminlogin
        // children: [
        //     { path: '', component: Dashboard },
        //     { path: 'products', component: Products },
        //     { path: 'orders', component: Orders }
        // ]
    }
];

export default routes;