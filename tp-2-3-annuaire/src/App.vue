<script setup>
import { ref, onMounted } from 'vue';
import api from '@/services/api.js';

const users = ref([]);
const loading = ref(false);
const error = ref("");

async function fetchUsers() {
    loading.value = true;
    error.value = "";

    try {
        const response = await api.get('/users');
        users.value = response.data;
    } catch (err) {
        error.value = "Impossible de charger les utilisateurs.";
    } finally {
        loading.value = false;
    }
}

onMounted(() => {
    fetchUsers();
});
</script>

<template>
    <h1>Annuaire</h1>

    <p v-if="loading">Chargement…</p>
    <p v-else-if="error">{{ error }}</p>

    <ul v-else>
        <li v-for="user in users" :key="user.id">
            {{ user.name }} - {{ user.email }}
        </li>
    </ul>
</template>
