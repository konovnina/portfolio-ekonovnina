import { createRouter, createWebHashHistory } from 'vue-router'

export const router = createRouter({
    history: createWebHashHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'home',
            component: () => import('../pages/HomePage.vue'),
        },
        {
            path: '/cases/application',
            name: 'application',
            component: () => import('../cases/application/ApplicationPage.vue'),
        },
        {
            path: '/cases/orders',
            name: 'orders',
            component: () => import('../cases/orders/OrdersPage.vue'),
        },
        {
            path: '/cases/catalog',
            name: 'catalog',
            component: () => import('../cases/catalog/CatalogPage.vue'),
        },
        {
            path: '/cases/configurator',
            name: 'configurator',
            component: () => import('../cases/configurator/ConfiguratorPage.vue'),
        },
        {
            path: '/:pathMatch(.*)*',
            redirect: '/',
        },
    ],
})