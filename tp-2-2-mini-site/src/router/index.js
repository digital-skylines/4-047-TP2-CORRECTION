import { createRouter, createWebHistory } from 'vue-router';
import HomePage from '@/pages/HomePage.vue';

const router = createRouter({
    history: createWebHistory(),
    routes: [
        { path: '/', name: 'home', component: HomePage },
        { path: '/a-propos', name: 'about', component: () => import('@/pages/AboutPage.vue') },
        { path: '/livres', name: 'books', component: () => import('@/pages/BooksPage.vue') },
        { path: '/livres/:id', name: 'book-detail', component: () => import('@/pages/BookDetailPage.vue'), props: (route) => ({ id: Number(route.params.id) }) },
        { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('@/pages/NotFoundPage.vue') },
    ],
});

export default router;
