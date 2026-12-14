import { ref, computed } from 'vue';
import { defineStore } from 'pinia';

export const useCounterStore = defineStore('counter', () => {
    // States
    const count = ref(0);

    // Getters
    const double = computed(() => count.value * 2);

    // Actions
    function increment() {
        count.value++;
    }

    function reset() {
        count.value = 0;
    }

    function incrementBy(amount) {
        count.value += amount;
    }

    return { count, double, increment, reset, incrementBy };
});
