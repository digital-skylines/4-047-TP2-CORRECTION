<script setup>
import { storeToRefs } from 'pinia';
import { useCounterStore } from '@/stores/counter.js';

const { count } = storeToRefs(useCounterStore());
</script>

<template>
    <p>Compteur : {{ count }}</p>
</template>
