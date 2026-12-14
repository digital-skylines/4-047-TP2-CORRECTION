import { createRouter, createWebHistory } from 'vue-router';
import HomePage from '@/pages/HomePage.vue';

// Pour tester la garde : passez à true
const isLoggedIn = false;

const router = createRouter({
    history: createWebHistory(),
    routes: [
        { path: '/', name: 'home', component: HomePage },
        { path: '/a-propos', name: 'about', component: () => import('@/pages/AboutPage.vue') },
        { path: '/livres', name: 'books', component: () => import('@/pages/BooksPage.vue') },
        { path: '/livres/:id', name: 'book-detail', component: () => import('@/pages/BookDetailPage.vue'), props: (route) => ({ id: Number(route.params.id) }) },
        { path: '/admin', name: 'admin', component: () => import('@/pages/AdminPage.vue'), meta: { requiresAuth: true } },
        { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('@/pages/NotFoundPage.vue') },
    ],
});

router.beforeEach((to) => {
    if (to.meta.requiresAuth && !isLoggedIn) {
        return { name: 'home' };
    }
});

export default router;
