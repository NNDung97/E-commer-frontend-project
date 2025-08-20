import categoryitem from '../pages/categoryitem.vue';

const routes = [
    {
        path: '/collections/:slug',
        name: 'collections',
        component: categoryitem
    }
];

export default routes;