<script setup>
import { ref } from 'vue';
import { useBooksStore } from '@/stores/books.js';

const booksStore = useBooksStore();

const title = ref("");
const author = ref("");
const year = ref("");
const error = ref("");
const message = ref("");

async function onAddBook() {
    message.value = "";

    if (title.value !== "" && author.value !== "" && year.value !== "") {
        await booksStore.addBook({ title: title.value, author: author.value, year: year.value });

        error.value = "";
        message.value = "Le livre « " + title.value + " » a été ajouté.";
        title.value = "";
        author.value = "";
        year.value = "";
    } else {
        error.value = "Le titre, l'auteur et l'année sont obligatoires.";
    }
}
</script>

<template>
    <h1>Administration</h1>
    <h2>Ajouter un livre</h2>

    <form class="book-form" @submit.prevent="onAddBook">
        <input v-model.trim="title" type="text" placeholder="Titre">
        <input v-model.trim="author" type="text" placeholder="Auteur">
        <input v-model.number="year" type="number" placeholder="Année">
        <button type="submit" class="btn">Ajouter</button>
    </form>

    <p v-if="error" class="error">{{ error }}</p>
    <p v-if="message" class="success">{{ message }}</p>
</template>

<style scoped>
.book-form {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    margin-bottom: 1rem;
}

@media (min-width: 640px) {
    .book-form {
        flex-direction: row;
        flex-wrap: wrap;
    }

    .book-form input {
        flex: 1 1 160px;
        width: auto;
    }
}
</style>
