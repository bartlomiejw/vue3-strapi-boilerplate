import { createRouter, createWebHistory } from 'vue-router';
import type { RouteRecordRaw } from 'vue-router';
import i18n from '../i18n';

const routes: RouteRecordRaw[] = [
    {
        path: '/',
        component: () => import('../layouts/DefaultLayout.vue'),
        children: [
            {
                path: '',
                name: 'index',
                component: () => import('../views/IndexView.vue')
            },
            {
                path: 'about',
                name: 'about',
                component: () => import('../views/AboutView.vue')
            },
            {
                path: 'contact',
                name: 'contact',
                component: () => import('../views/ContactView.vue')
            }
        ]
    },
    {
        path: '/minimal',
        component: () => import('../layouts/FullscreenLayout.vue'),
        children: [
            {
                path: '',
                name: 'minimal',
                component: () => import('../views/MinimalView.vue')
            }
        ]
    },
    {
        path: '/:pathMatch(.*)*',
        name: 'not-found',
        component: () => import('../views/NotFoundView.vue')
    }
];

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes,
    scrollBehavior(to, from, savedPosition) {
        if (savedPosition) {
            return savedPosition;
        } else {
            return { top: 0 };
        }
    }
});

// i18n routing support
router.beforeEach((to, from, next) => {
    const localeFromPath = to.path.split('/')[1];
    const supportedLocales = ['en', 'fr', 'ar', 'pl'];
    
    if (supportedLocales.includes(localeFromPath)) {
        i18n.global.locale.value = localeFromPath;
    }
    
    next();
});

export default router;

