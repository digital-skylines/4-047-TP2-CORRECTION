<script setup>
import { ref, onMounted } from 'vue';
import api from '@/services/api.js';

const users = ref([]);
const loading = ref(false);
const error = ref("");

const selectedUser = ref(null);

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

async function onSelect(id) {
    try {
        const response = await api.get(`/users/${id}`);
        selectedUser.value = response.data;
    } catch (err) {
        error.value = "Impossible de charger cet utilisateur.";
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
            <button @click="onSelect(user.id)">Voir</button>
        </li>
    </ul>

    <div v-if="selectedUser">
        <h2>{{ selectedUser.name }}</h2>
        <p>Téléphone : {{ selectedUser.phone }}</p>
        <p>Ville : {{ selectedUser.address.city }}</p>
        <p>Entreprise : {{ selectedUser.company.name }}</p>
    </div>
</template>
