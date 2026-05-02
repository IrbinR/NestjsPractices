<script setup lang="ts">
    import Formulario from "./FormularioComponent.vue"
    import TablaLibros from "./TablaComponent.vue"
    
</script>

<template>
    <div class="section">
        <Formulario/>
        <TablaLibros/>
    </div>
</template>

<style scoped>
    .section {
        display: flex;
        gap: 1.5rem;
        flex-wrap: wrap;
    }
    
</style>
