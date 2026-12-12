import { ref, computed } from 'vue';
import { defineStore } from 'pinia';

export const useBooksStore = defineStore('books', () => {

    // States
    const books = ref([
        { id: 1, title: 'Le Petit Prince', author: 'Antoine de Saint-Exupéry', year: 1943, available: true },
        { id: 2, title: 'L\'Étranger', author: 'Albert Camus', year: 1942, available: false },
        { id: 3, title: 'Les Misérables', author: 'Victor Hugo', year: 1862, available: true },
        { id: 4, title: 'Madame Bovary', author: 'Gustave Flaubert', year: 1857, available: true },
        { id: 5, title: 'Le Comte de Monte-Cristo', author: 'Alexandre Dumas', year: 1844, available: false },
    ]);
    const selection = ref([]);

    // Getters
    const availableCount = computed(() => books.value.filter(book => book.available).length);
    const selectedBooks = computed(() => books.value.filter(book => selection.value.includes(book.id)));

    // Actions
    function toggleAvailable(id) {
        const book = books.value.find(book => book.id === id);
        book.available = !book.available;
    }

    function toggleSelection(id) {
        if (selection.value.includes(id)) {
            selection.value = selection.value.filter(item => item !== id);
        } else {
            selection.value.push(id);
        }
    }

    function addBook(book) {
        books.value.push({ ...book, id: Date.now(), available: true });
    }

    return { books, selection, availableCount, selectedBooks, toggleAvailable, toggleSelection, addBook };
});
