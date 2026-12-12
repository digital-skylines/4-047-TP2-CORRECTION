<script setup>
import { RouterLink } from 'vue-router';

defineProps(["book"]);
</script>

<template>
    <article class="book-card">
        <h3 class="book-card__title">
            <RouterLink :to="{ name: 'book-detail', params: { id: book.id } }">{{ book.title }}</RouterLink>
        </h3>
        <p class="book-card__meta">{{ book.author }}, {{ book.year }}</p>
        <span v-if="book.available" class="badge badge--available">Disponible</span>
        <span v-else class="badge badge--borrowed">Emprunté</span>

        <div class="book-card__actions">
            <slot />
        </div>
    </article>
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
