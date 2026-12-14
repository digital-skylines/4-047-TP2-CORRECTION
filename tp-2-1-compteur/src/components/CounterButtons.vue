<script setup>
import { useCounterStore } from '@/stores/counter.js';

const { increment, reset } = useCounterStore();
</script>

<template>
    <button @click="increment">+1</button>
    <button @click="reset">Remise à zéro</button>
</template>
