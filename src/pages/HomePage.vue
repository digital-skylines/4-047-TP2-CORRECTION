<script setup>
import { RouterLink } from 'vue-router';
</script>

<template>
    <h1>Bienvenue</h1>
    <p>Consultez les livres de la bibliothèque, empruntez-les et préparez votre sélection.</p>
    <RouterLink :to="{ name: 'books' }" class="btn">Voir les livres</RouterLink>
</template>
