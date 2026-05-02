<script setup lang="ts">
    import Header from "./components/HeaderComponent.vue";
    import CardsControl from "./components/CardsControlComponent.vue";
    import SectionFormulario from "./components/SectionFormularioComponent.vue";
    import Popup from "./components/PopupComponent.vue"
    import  { usePopupStore } from "./stores/Popup"

    const popupStore = usePopupStore();
</script>

<template>
    <div class="container">
        <Header/>
        <CardsControl/>
        <SectionFormulario/>
        <Popup class="container__popup" :class="{activePopup: popupStore.activePopup}"/>
    </div>
</template>

<style scoped>
    .container {
        display: flex;
        flex-direction: column;
        justify-content: center;
        width: 100%;
        max-width: 90rem;
        gap: 2.5rem;
    }    

    .container__popup {
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%) scale(0);
        opacity: 0;
        pointer-events: none;
        transition: transform 0.3s, opacity 0.3s;
    }

    .activePopup {
        opacity: 1;
        pointer-events: auto;
        transform: translate(-50%, -50%) scale(1);
    }
</style>
