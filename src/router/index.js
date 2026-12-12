import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '@/stores/auth.js';
import HomePage from '@/pages/HomePage.vue';

const router = createRouter({
    history: createWebHistory(),
    routes: [
        { path: '/', name: 'home', component: HomePage },
        { path: '/livres', name: 'books', component: () => import('@/pages/BooksPage.vue') },
        {
            path: '/livres/:id',
            name: 'book-detail',
            component: () => import('@/pages/BookDetailPage.vue'),
            props: (route) => ({ id: Number(route.params.id) }),
        },
        { path: '/selection', name: 'selection', component: () => import('@/pages/SelectionPage.vue') },
        {
            path: '/admin',
            name: 'admin',
            component: () => import('@/pages/AdminPage.vue'),
            meta: { requiresAuth: true },
        },
        { path: '/connexion', name: 'login', component: () => import('@/pages/LoginPage.vue') },
    ],
});

router.beforeEach((to) => {
    const auth = useAuthStore();

    if (to.meta.requiresAuth && !auth.isLoggedIn) {
        return { name: 'login' };
    }
});

export default router;
