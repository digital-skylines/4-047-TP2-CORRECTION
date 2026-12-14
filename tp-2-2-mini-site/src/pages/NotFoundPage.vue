<script setup>
import { RouterLink } from 'vue-router';
</script>

<template>
    <h1>Page introuvable</h1>
    <RouterLink :to="{ name: 'home' }">Retour à l'accueil</RouterLink>
</template>
