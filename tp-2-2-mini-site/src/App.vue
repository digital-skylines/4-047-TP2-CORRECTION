<script setup>
import { RouterLink, RouterView } from 'vue-router';
</script>

<template>
    <nav>
        <RouterLink :to="{ name: 'home' }">Accueil</RouterLink> |
        <RouterLink :to="{ name: 'about' }">À propos</RouterLink>
    </nav>

    <RouterView />
</template>
