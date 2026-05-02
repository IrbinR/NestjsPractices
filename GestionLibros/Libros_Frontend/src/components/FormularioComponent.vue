<script setup lang="ts">
    import { ref } from "vue"
    import { useDataStore } from "../stores/data";
    import { useCardStore } from "../stores/cards";

    interface Book {
        titulo: string;
        autor: string;
        paginas: number;
        editorial: string;
    } 

    const data = useDataStore();
    const card = useCardStore();

    const book = ref<Book>(
        {
            titulo: "",
            autor: "",
            paginas: 0,
            editorial: ""
        }
    );

    const addBook = async () => {
        if (book.value.titulo.trim() && book.value.autor.trim() && book.value.paginas && book.value.editorial.trim()) {
            await data.createBook(book.value);
            card.total();
            
            book.value = {
                titulo: "",
                autor: "",
                paginas: 0,
                editorial: ""
            }
        }
    }

</script>

<template>
    <div class="formContainer border">
        <div class="headForm">
            <h3>Agregar Nuevo Libro</h3>
            <h4 class="colorFont">Completa el formulario para agregar un libro</h4>
        </div>
        <form class="formulario" @submit.prevent="addBook">
            <label>
                <span>Título</span>
                <input type="text" v-model="book.titulo" placeholder="Ej: Don Quijote">
            </label>

            <label>
                <span>Autor</span>
                <input type="text" v-model="book.autor" placeholder="Ej: Miguel de Cervantes">
            </label>

            <label>
                <span>Páginas</span>
                <input type="number" v-model="book.paginas" min="0">
            </label>

            <label>
                <span>Editorial</span>
                <input type="text" v-model="book.editorial" placeholder="Ej: Pinguin Clásicos">
            </label>

            <button type="submit">Agregar Libro</button>
        </form>
    </div>
</template>

<style scoped>
    .formContainer,
    .formulario,
    .formulario label {
        display: flex;
        flex-direction: column;
    }

    .formContainer {
        flex: 1 2 300px;
        background-color: #F7F7F7;
        gap: 2rem;
        overflow-x: auto;
    }

    .headForm {
        line-height: 1.8rem;
        padding: 1.5rem;
        padding-bottom: 0;
        min-width: 193px;
    }

    .headForm :is(h3, h4) {
        white-space: nowrap;
    }

    .headForm h4 {
        font-size: 0.9rem;
    }

    .formulario {
        gap: 1rem;
        margin: 0 1.5rem;
        margin-bottom: 2rem;
        min-width: 193px;
    }

    .formulario label {
        gap: 0.5rem;
    }

    .formulario label input {
        padding: 0.6rem;
        border-radius: 0.4rem;
        border: solid 1px gray;
    }

    .formulario button {
        background-color: #001D8B;
        border: none;
        color: white;
        font-family: "Roboto", sans-serif;
        font-size: 0.9rem;
        padding: 0.8rem;
        border-radius: 0.4rem;
        font-weight: 900;
        margin-top: 0.5rem;
        cursor: pointer;
    }

    .formulario button:hover {
        background-color: #0F32B7;
    }


</style>
