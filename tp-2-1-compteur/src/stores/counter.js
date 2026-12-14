import { ref } from 'vue';
import { defineStore } from 'pinia';

export const useCounterStore = defineStore('counter', () => {
    // States
    const count = ref(0);

    // Actions
    function increment() {
        count.value++;
    }

    return { count, increment };
});
