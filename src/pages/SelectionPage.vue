<script setup>
import { storeToRefs } from 'pinia';
import BookCard from '@/components/BookCard.vue';
import { useBooksStore } from '@/stores/books.js';

const booksStore = useBooksStore();
const { selectedBooks } = storeToRefs(booksStore);
const { toggleSelection } = booksStore;
</script>

<template>
    <h1>Ma sélection</h1>

    <p v-if="selectedBooks.length === 0" class="muted">Votre sélection est vide.</p>

    <div v-else class="grid">
        <BookCard v-for="book in selectedBooks" :key="book.id" :book="book">
            <button type="button" class="btn btn--light" @click="toggleSelection(book.id)">Retirer de ma sélection</button>
        </BookCard>
    </div>
</template>
