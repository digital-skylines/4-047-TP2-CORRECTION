<script setup>
import { useCounterStore } from '@/stores/counter.js';

const { increment } = useCounterStore();
</script>

<template>
    <button @click="increment">+1</button>
</template>
