import { createRouter, createWebHistory } from 'vue-router'


const routes = [
    {
        path: '/',
        component: () => import('../pages/dashboard.vue')
    },
    {
        path: '/notFound',
        component: () => import('../pages/notFound.vue')
    },
    {
        path: '/:pathMatch(.*)*',
        component: () => import('../pages/notFound.vue')
    }
]

export const router = createRouter({
    history: createWebHistory(),
    routes
})