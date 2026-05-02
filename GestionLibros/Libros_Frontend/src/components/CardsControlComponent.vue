<script setup lang="ts">
    import Book from "../assets/book.svg"
    import PagesBook from "../assets/pages.svg"
    import Promedio from "../assets/promedio.svg"
    import { useCardStore } from "../stores/cards.ts"
    import { onMounted } from "vue"

    /* const totalBooks = ref<number>(0);
    const totalPages = ref<number>(0);
    const promedioPages = ref<number>(0); */
    const bookStores = useCardStore();

    /* const addValues = async () => {
        const values = await bookStores.total();
        totalBooks.value = values.books;
        totalPages.value = values.pages;
        promedioPages.value = values.promedioPages;
    } */

    /* const init = async () => {
        await bookStores.total();
    } */
    onMounted(() => {
        bookStores.total();
    })

    // init();


</script>

<template>
    <div class="cardContainer">
        <div class="card border">
            <div class="card__info">
                <span class="colorFont">Total de Libros</span>
                <span>{{bookStores.totalBooks}}</span>
            </div>

            <div class="borderIcon">
                <Book class="card__icon"/>
            </div>
        </div>

        <div class="card border">
            <div class="card__info">
                <span class="colorFont">Total de Páginas</span>
                <span>{{bookStores.totalPages}}</span>
            </div>

            <div class="borderIcon">
                <PagesBook class="card__icon"/>
            </div>
        </div>

        <div class="card border">
            <div class="card__info">
                <span class="colorFont">Promedio por Libro</span>
                <span>{{bookStores.promedioPages}}</span>
            </div>

            <div class="borderIcon">
                <Promedio class="card__icon"/>
            </div>
        </div>
    </div>
</template>

<style scoped>
    .cardContainer {
        display: flex;
        flex-wrap: wrap;
        gap: 1.5rem;
        overflow-x: auto;
        padding: 0.2rem;
    }

    .card {
        display: flex;
        flex: 1 0 250px;
        justify-content: space-between;
        align-items: center;
        height: 8rem;
        padding: 0 1.5rem;
        gap: 1rem;
    }

    .cardContainer .card:nth-child(1) {
        background-color: #E7E9F1;
    }

    .cardContainer .card:nth-child(2) {
        background-color: #E6EDF9;
    }

    .cardContainer .card:nth-child(3) {
        background-color: #F7F7F7;
    }

    .card__info {
        display: flex;
        flex-direction: column;
        gap: 0.4rem;
    }

    .card__info span:first-child {
        white-space: nowrap;
    }

    .card__info span:last-child {
        font-size: 2.5rem;
    }

    .card:not(:nth-child(2)) .card__info span:last-child {
        color: #001D8B;
    }

    .card:nth-child(2) .card__info span:last-child {
        color: #0158FF;
    }

    .borderIcon {
        display: flex;
        border-radius: 0.5rem;
        padding: 0.2rem;
    }

    .cardContainer .card:nth-child(1) .borderIcon {
        background-color: #BBBCC3;
    }

    .cardContainer .card:nth-child(2) .borderIcon {
        background-color: #B2CEFF;
    }

    .cardContainer .card:nth-child(3) .borderIcon {
        background-color: #D4D4D4;
    }

    .card__icon {
        width: 2rem;
    }

    .cardContainer .card.card:nth-child(1) .card__icon {
        color: #25343F;
    }

    .cardContainer .card.card:nth-child(2) .card__icon {
        color: #1C4D8D;
    }

    .cardContainer .card.card:nth-child(3) .card__icon {
        color: #E9762B;
    }

</style>
