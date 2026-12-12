<script setup>
import { storeToRefs } from 'pinia';
import { useBooksStore } from '@/stores/books.js';

const booksStore = useBooksStore();
const { availableCount } = storeToRefs(booksStore);
</script>

<template>
    <header class="header">
        <p class="header__title">Bibliothèque</p>
        <p class="header__count">{{ availableCount }} livre(s) disponible(s)</p>
    </header>
</template>

<style scoped>
.header {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
    padding: 1rem;
    background: #fff;
    border-bottom: 1px solid var(--border);
}

.header p {
    margin: 0;
}

.header__title {
    font-size: 1.25rem;
    font-weight: 700;
}

.header__nav {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem 1rem;
}

.header__nav a {
    font-weight: 600;
    text-decoration: none;
}

.header__nav a.router-link-exact-active {
    text-decoration: underline;
}

.header__count {
    color: var(--muted);
}

@media (min-width: 960px) {
    .header {
        flex-direction: row;
        align-items: center;
        gap: 1.5rem;
        padding: 1rem 2rem;
    }

    .header__nav {
        flex: 1;
    }
}
</style>
