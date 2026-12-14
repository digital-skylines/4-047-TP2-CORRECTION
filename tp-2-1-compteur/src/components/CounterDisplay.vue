<script setup>
import { storeToRefs } from 'pinia';
import { useCounterStore } from '@/stores/counter.js';

const { count, double } = storeToRefs(useCounterStore());
</script>

<template>
    <p>Compteur : {{ count }}</p>
    <p>Double : {{ double }}</p>
</template>
