<script setup>
import { storeToRefs } from 'pinia';
import BookCard from '@/components/BookCard.vue';
import { useBooksStore } from '@/stores/books.js';
import { useAuthStore } from '@/stores/auth.js';

const booksStore = useBooksStore();
const { books, loading, error } = storeToRefs(booksStore);
const { toggleAvailable, removeBook } = booksStore;

const { isLoggedIn } = storeToRefs(useAuthStore());
</script>

<template>
    <h1>Livres</h1>

    <p v-if="loading" class="muted">Chargement…</p>
    <p v-else-if="error" class="error">{{ error }}</p>

    <div class="grid">
        <BookCard v-for="book in books" :key="book.id" :book="book">
            <button type="button" class="btn" @click="toggleAvailable(book.id)">
                {{ book.available ? "Emprunter" : "Rendre" }}
            </button>
            <button v-if="isLoggedIn" type="button" class="btn btn--danger" @click="removeBook(book.id)">Supprimer</button>
        </BookCard>
    </div>
</template>
