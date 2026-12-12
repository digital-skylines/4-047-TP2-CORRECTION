<script setup>
import { storeToRefs } from 'pinia';
import { useBooksStore } from '@/stores/books.js';

const booksStore = useBooksStore();
const { books } = storeToRefs(booksStore);
const { toggleAvailable } = booksStore;
</script>

<template>
    <h1>Livres</h1>

    <div class="grid">
        <article v-for="book in books" :key="book.id" class="book-card">
            <h3 class="book-card__title">{{ book.title }}</h3>
            <p class="book-card__meta">{{ book.author }}, {{ book.year }}</p>
            <span v-if="book.available" class="badge badge--available">Disponible</span>
            <span v-else class="badge badge--borrowed">Emprunté</span>

            <div class="book-card__actions">
                <button type="button" class="btn" @click="toggleAvailable(book.id)">
                    {{ book.available ? "Emprunter" : "Rendre" }}
                </button>
            </div>
        </article>
    </div>
</template>

<style scoped>
.book-card {
    padding: 1rem 1.25rem;
    background: #fff;
    border: 2px solid var(--border);
    border-radius: 10px;
}

.book-card__title {
    margin: 0 0 0.25rem;
    font-size: 1.1rem;
}

.book-card__title a {
    text-decoration: none;
}

.book-card__meta {
    margin: 0 0 0.25rem;
    color: var(--muted);
}

.book-card__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-top: 0.75rem;
}
</style>
