import { ref } from 'vue';
import { defineStore } from 'pinia';

export const useAuthStore = defineStore('auth', () => {

    // States
    const isLoggedIn = ref(false);

    // Actions
    function login() {
        isLoggedIn.value = true;
    }

    function logout() {
        isLoggedIn.value = false;
    }

    return { isLoggedIn, login, logout };
});
