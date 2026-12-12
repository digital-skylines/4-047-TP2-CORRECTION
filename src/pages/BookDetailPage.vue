<script setup>
import { computed } from 'vue';
import { RouterLink } from 'vue-router';
import { useBooksStore } from '@/stores/books.js';

const props = defineProps(["id"]);

const booksStore = useBooksStore();
const { toggleSelection } = booksStore;

const book = computed(() => booksStore.books.find(book => book.id === props.id));
const isBookSelected = computed(() => booksStore.selection.includes(props.id));
</script>

<template>
    <RouterLink :to="{ name: 'books' }" class="back-link">Retour aux livres</RouterLink>

    <p v-if="booksStore.loading" class="muted">Chargement…</p>
    <article v-else-if="book" class="book-detail">
        <h1>{{ book.title }}</h1>
        <p class="book-detail__meta">{{ book.author }}, {{ book.year }}</p>
        <span v-if="book.available" class="badge badge--available">Disponible</span>
        <span v-else class="badge badge--borrowed">Emprunté</span>

        <div class="book-detail__actions">
            <button type="button" class="btn" @click="toggleSelection(book.id)">
                {{ isBookSelected ? "Retirer de ma sélection" : "Ajouter à ma sélection" }}
            </button>
        </div>
    </article>
    <p v-else class="muted">Ce livre n'existe pas.</p>
</template>

<style scoped>
.back-link {
    display: inline-block;
    margin-bottom: 1rem;
}

.book-detail {
    padding: 1.25rem;
    background: #fff;
    border: 2px solid var(--border);
    border-radius: 10px;
}

.book-detail__meta {
    margin: 0 0 0.5rem;
    color: var(--muted);
}

.book-detail__actions {
    margin-top: 1rem;
}
</style>
