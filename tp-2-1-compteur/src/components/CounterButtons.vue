<script setup>
import { useCounterStore } from '@/stores/counter.js';

const { increment, reset, incrementBy } = useCounterStore();
</script>

<template>
    <button @click="increment">+1</button>
    <button @click="incrementBy(5)">+5</button>
    <button @click="incrementBy(10)">+10</button>
    <button @click="reset">Remise à zéro</button>
</template>
