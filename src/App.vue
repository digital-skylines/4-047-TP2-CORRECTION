<script setup>
import { onMounted } from 'vue';
import { RouterView } from 'vue-router';
import AppHeader from '@/components/AppHeader.vue';
import { useBooksStore } from '@/stores/books.js';

const { fetchBooks } = useBooksStore();

onMounted(() => {
    fetchBooks();
});
</script>

<template>
    <AppHeader />
    <main class="page">
        <RouterView />
    </main>
</template>
