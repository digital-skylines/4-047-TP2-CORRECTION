<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { books } from '@/data/books.js';

const props = defineProps(["id"]);
const router = useRouter();

const book = computed(() => books.find((item) => item.id === props.id));

function onBack() {
    router.push({ name: 'books' });
}
</script>

<template>
    <div v-if="book">
        <h1>{{ book.title }}</h1>
        <p>Auteur : {{ book.author }}</p>
    </div>
    <p v-else>Ce livre n'existe pas.</p>

    <button @click="onBack">Retour à la liste</button>
</template>
