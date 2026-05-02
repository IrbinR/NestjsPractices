import { defineStore } from "pinia";
import { useDataStore } from "./data";
import { ref } from "vue"

export const useCardStore = defineStore("card", () => {
    const data = useDataStore();

    const totalBooks = ref<number>(0);
    const totalPages = ref<number>(0);
    const promedioPages = ref<number>(0);
    interface Book {
        id: number;
        titulo: string;
        autor: string;
        paginas: number;
        editorial: string;
    }
    const total = () => {
        try {
            const books = data.books;
            const countPages = books.reduce((acc: number, book: Book) => {
                acc += book.paginas;
                return acc;
            }, 0)
            const countBooks = books.length;
            const promedio = countBooks ? Math.round((countPages / countBooks)*100)/100 : 0;

            totalBooks.value = countBooks;
            totalPages.value = countPages;
            promedioPages.value = promedio;
        } catch (error) {
            console.log(error);
            throw error;
        }
    };

    return {
        totalBooks,
        totalPages,
        promedioPages,
        total
    }
})
