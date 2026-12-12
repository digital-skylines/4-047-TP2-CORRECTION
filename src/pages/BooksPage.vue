<script setup>
import { storeToRefs } from 'pinia';
import BookCard from '@/components/BookCard.vue';
import { useBooksStore } from '@/stores/books.js';

const booksStore = useBooksStore();
const { books } = storeToRefs(booksStore);
const { toggleAvailable } = booksStore;
</script>

<template>
    <h1>Livres</h1>

    <div class="grid">
        <BookCard v-for="book in books" :key="book.id" :book="book">
            <button type="button" class="btn" @click="toggleAvailable(book.id)">
                {{ book.available ? "Emprunter" : "Rendre" }}
            </button>
        </BookCard>
    </div>
</template>
