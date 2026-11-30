import { createRouter, createWebHistory } from 'vue-router'

export const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),

    scrollBehavior(to, from, savedPosition) {
        if (savedPosition) {
            return savedPosition
        }

        if (to.hash) {
            return {
                el: to.hash,
                top: 24,
                behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
                    ? 'auto'
                    : 'smooth',
            }
        }

        return { top: 0 }
    },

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
            path: '/cases/article',
            name: 'article',
            component: () => import('../cases/article/ArticlePage.vue'),
        },
        {
            path: '/:pathMatch(.*)*',
            redirect: '/',
        },
    ],
})