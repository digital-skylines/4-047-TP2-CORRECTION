<script setup>
import { RouterLink } from 'vue-router';
import { books } from '@/data/books.js';
</script>

<template>
    <h1>Livres</h1>

    <ul>
        <li v-for="book in books" :key="book.id">
            <RouterLink :to="{ name: 'book-detail', params: { id: book.id } }">{{ book.title }}</RouterLink>
        </li>
    </ul>
</template>
