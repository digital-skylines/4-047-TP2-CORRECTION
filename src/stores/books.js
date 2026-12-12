import { ref, computed } from 'vue';
import { defineStore } from 'pinia';
import { api } from '@/services/api.js';

export const useBooksStore = defineStore('books', () => {

    // States
    const books = ref([]);
    const selection = ref([]);
    const loading = ref(false);
    const error = ref("");

    // Getters
    const availableCount = computed(() => books.value.filter(book => book.available).length);
    const selectedBooks = computed(() => books.value.filter(book => selection.value.includes(book.id)));

    // Actions
    async function fetchBooks() {
        loading.value = true;
        error.value = "";

        try {
            const response = await api.get('/books', { params: { _sort: 'title', _order: 'asc' } });
            books.value = response.data;
        } catch (err) {
            error.value = "Impossible de charger les livres. Vérifiez que l'API est démarrée.";
        } finally {
            loading.value = false;
        }
    }

    async function toggleAvailable(id) {
        const book = books.value.find(book => book.id === id);
        const response = await api.patch('/books/' + id, { available: !book.available });
        book.available = response.data.available;
    }

    function toggleSelection(id) {
        if (selection.value.includes(id)) {
            selection.value = selection.value.filter(item => item !== id);
        } else {
            selection.value.push(id);
        }
    }

    async function addBook(book) {
        const response = await api.post('/books', { ...book, available: true });
        books.value.push(response.data);
    }

    async function removeBook(id) {
        await api.delete('/books/' + id);
        books.value = books.value.filter(book => book.id !== id);
        selection.value = selection.value.filter(item => item !== id);
    }

    return {
        books,
        selection,
        loading,
        error,
        availableCount,
        selectedBooks,
        fetchBooks,
        toggleAvailable,
        toggleSelection,
        addBook,
        removeBook,
    };
});
