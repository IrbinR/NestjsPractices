<script setup lang="ts">
    import { usePopupStore } from "../stores/Popup"
    import { useDataStore } from "../stores/data"

    const popupStore = usePopupStore();
    const dataStore = useDataStore();

    const cancelarPopup = () => {
        popupStore.activePopup = false;
        popupStore.myBook = {
            id: 0,
            titulo: "",
            autor: "",
            paginas: 0,
            editorial: ""
        };
    }

    const saveChanges = async () => {
        const { id, ...book } = popupStore.myBook;
        await dataStore.updateBook(id, book);
        popupStore.activePopup = false;
    }
    
</script>

<template>
    <div class="popup">
        <h2 class="popup__head">
            Editar datos
        </h2>

        <div class="popup__title">
            <label for="">Título</label>
            <input type="text" v-model="popupStore.myBook.titulo">
        </div>

        <div class="popup__autor">
            <label for="">Autor</label>
            <input type="text" v-model="popupStore.myBook.autor">
        </div>

        <div class="popup__paginas">
            <label for="">Páginas</label>
            <input type="number" v-model="popupStore.myBook.paginas">
        </div>

        <div class="popup__editorial">
            <label for="">Editorial</label>
            <input type="text" v-model="popupStore.myBook.editorial">
        </div>

        <div class="popup__button">
            <button @click="saveChanges">Aceptar</button>
            <button @click="cancelarPopup">Cancelar</button>
        </div>

    </div>

</template>

<style scoped>
    .popup,
    .popup__title,
    .popup__autor,
    .popup__paginas,
    .popup__editorial,
    .popup__button {
        display: flex;
    }

    .popup {
        background-color: white;
        width: 30rem;
        /* max-width: 40rem; */
        padding: 2rem;
        flex-direction: column;
        box-shadow: 1px 1px 20px 1px black;
    }

    .popup,
    .popup__title,
    .popup__autor,
    .popup__paginas,
    .popup__editorial {
        gap: 0.5rem;
    }

    .popup,
    .popup__button button {
        border-radius: 0.5rem;

    }

    .popup__title,
    .popup__autor,
    .popup__paginas,
    .popup__editorial,
    .popup__button {
        flex-wrap: wrap;
    }

    .popup__head,
    .popup__title,
    .popup__autor,
    .popup__paginas,
    .popup__editorial,
    .popup__button {
        overflow-x: auto;
    }


    div label {
        flex: 1 1 65px;
    }

    div input {
        flex: 2 1 120px;
        min-width: 107px;
    }

    .popup__button {
        justify-content: space-around;
        margin-top: 1rem;
        gap: 0.5rem;
    }

    .popup__button button {
        width: 6rem;
        padding: 0.5rem 1rem;
        border-color: transparent;
        color: white;
        font-size: 1rem;
        font-weight: 600;
        cursor: pointer;
    }

    .popup__button button:first-child {
        background-color: #00923E;
    }

    .popup__button button:first-child:hover {
        background-color: #209A54;
    }

    .popup__button button:last-child {
        background-color: #FF3737;
    }

    .popup__button button:last-child:hover {
        background-color: #FC5151;
    }

    @media (max-width: 500px) {
        .popup {
            width: 75%;
        }
    }
    
</style>
