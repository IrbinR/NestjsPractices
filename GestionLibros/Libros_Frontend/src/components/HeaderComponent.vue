<script setup lang="ts">
    
</script>

<template>
    <div class="headerContainer">
        <h1 class="titulo">Mi Biblioteca</h1>
        <h2 class="subtitulo colorFont">Gestiona tu colección de libros de forma fácil y elegante</h2>
    </div>
</template>

<style scoped>
    .headerContainer {
        display: flex;
        flex-direction: column;
        gap: 0.6rem;
        overflow-x: auto;
    }

    .titulo {
        font-size: 2.8rem;
        white-space: nowrap;
    }    

    .subtitulo {
        font-size: calc(2.8rem/2);
        min-width: 250px;
    }
    
</style>
