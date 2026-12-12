<script setup>
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth.js';

const router = useRouter();
const { login } = useAuthStore();

function onLogin() {
    login();
    router.push({ name: 'admin' });
}
</script>

<template>
    <h1>Connexion</h1>
    <p>Cette page simule une connexion : aucun identifiant n'est demandé.</p>
    <button type="button" class="btn" @click="onLogin">Se connecter</button>
</template>
