import axios from "axios";
import { defineStore } from "pinia";
import { ref } from "vue";

export const useDataStore = defineStore("data", () => {

    interface CreateBook {
        titulo: string;
        autor: string;
        paginas: number;
        editorial: string;
    }

    interface Book {
        id: number;
        titulo: string;
        autor: string;
        paginas: number;
        editorial: string;
    }

    const books = ref<Book[]>([]);
    
    const url = "http://localhost:3000/libro";
    const messageError = (error: unknown) => {
            if (axios.isAxiosError(error)) {
                if (error.response) {
                    console.log("Error del servidor:", error.response.status);
                } else if (error.request) {
                    console.log("Servidor no responde");
                }
                    
            } else {
                console.log("Error inesperado");
            }

    }

    const getBooks = async () => {
        try {
            const res = await axios.get(url);
            books.value = res.data;
        } catch (error) {
            messageError(error);
        }
        
    }

    const searchBook = async (id: number) => {
        try {
            const res = await axios.get(`${url}/${id}`)            
            return res.data;
        } catch (error) {
            messageError(error);
        }
    }

    const updateBook = async (id: number, book: CreateBook) => {
        try {
            await axios.put(`${url}/${id}`, book);
            await getBooks();
        } catch (error) {
            messageError(error);
        }
    }

    const createBook = async (book: CreateBook) => {
        try {
           await axios.post(url, book) 
           await getBooks();
        } catch (error) {
            messageError(error)            
        }
    }

    const deleteBook = async (id: number) => {
        try {
           await axios.delete(`${url}/${id}`)
           await getBooks();
        } catch (error) {
            messageError(error)
        }
    }

    return {
        books,
        getBooks,
        createBook,
        searchBook,
        updateBook,
        deleteBook
    }

})
