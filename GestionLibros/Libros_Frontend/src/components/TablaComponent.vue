<script setup lang="ts">
    import Coleccion from "../assets/coleccion.svg"
    import Edit from "../assets/edit.svg"
    import Trash from "../assets/borrar.svg"
    import { onMounted } from "vue"
    import { useDataStore } from "../stores/data"
    import { useCardStore } from "../stores/cards"
    import { usePopupStore } from "../stores/Popup"

    const dataStore = useDataStore();
    const cardStore = useCardStore();
    const popupStore = usePopupStore();

    const eliminarBook = async (id: number) => {
        await dataStore.deleteBook(id);
        cardStore.total();
    }

    const editarBook = async (id: number) => {
        popupStore.activePopup = true;
        const bookFound = await dataStore.searchBook(id);
        popupStore.myBook = bookFound;
    }
    
    onMounted(async () => {
        await dataStore.getBooks();
        cardStore.total();
    });

    
</script>

<template>
    <div class="tableContainer border">
        <div class="headTable">
            <h3>
                <Coleccion class="iconTable"/>
                <span>Mi Colección</span>
            </h3>
            <h4 class="colorFont">Tu colección de libros aparecerá aquí</h4>
        </div>

        <div class="tableWrapper">
            <table class="dataTable">
                <thead>
                    <tr>
                        <th>Título</th>
                        <th>Autor</th>
                        <th>Páginas</th>
                        <th>Editorial</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="book in dataStore.books" :key="book.id">
                        <td>{{book.titulo}}</td>
                        <td>{{book.autor}}</td>
                        <td><span>{{book.paginas}}</span></td>
                        <td>{{book.editorial}}</td>
                        <td>
                            <Edit class="iconTable iconTable-edit" @click="editarBook(book.id)"/>
                            <Trash class="iconTable iconTable-trash" @click="eliminarBook(book.id)"/>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>

<style scoped>
    .tableContainer {
        flex: 2 1 600px;
        display: flex;
        flex-direction: column;
        background-color: #F7F7F7;
        min-height: 7rem;
        max-height: 32rem;
        min-width: 0;
        overflow: auto;
    }

    .iconTable {
        width: 1.5rem;
        cursor: pointer;
    }

    .iconTable-edit {
        color: #06923E;
    }

    .iconTable-trash {
        color: #FF3737;
    }

    .headTable h3 {
        display: flex;
    }

    .headTable {
        line-height: 1.8rem;
        gap: 0.5rem;
        padding: 1.5rem;
        padding-bottom: 0;
        min-width: 267px;
    }

    .headTable h3 {
        align-items: center;
        gap: 0.3rem;
    }

    .headTable h4 {
        font-size: 0.9rem;
        white-space: nowrap;
    }

    .tableWrapper {
        display: flex;
        overflow: auto;
        margin: 1.5rem;
        margin-top: 2rem;
    }

    .dataTable {
        flex: 1 0 505px;
        border-collapse: collapse;
    }

    .dataTable thead {
        background-color: #EAEFEF;
        position: sticky;
        top: 0;
    }

    .dataTable :is(thead tr th, tbody tr td) {
        padding: 0.6rem 0;
        text-align: center;
    }

    .dataTable tbody tr td:nth-child(3) {
        color: #001D8B;
        font-weight: 600;
    }

    .dataTable tbody tr td:nth-child(3) span {
        background-color: #E5E8F3;
        padding: 0.5rem;
        border-radius: 1rem;
    }
    
    .dataTable tbody tr td:last-child {
        display: flex;
        justify-content: center;
        gap: 0.5rem;
    }
    
</style>
