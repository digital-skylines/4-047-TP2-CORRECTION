<script setup>
import { ref, onMounted } from 'vue';
import api from '@/services/api.js';

const users = ref([]);

async function fetchUsers() {
    const response = await api.get('/users');
    users.value = response.data;
}

onMounted(() => {
    fetchUsers();
});
</script>

<template>
    <h1>Annuaire</h1>

    <ul>
        <li v-for="user in users" :key="user.id">
            {{ user.name }} - {{ user.email }}
        </li>
    </ul>
</template>
