import { defineStore } from "pinia";
import { ref } from "vue";

export const usePopupStore = defineStore("popup", () => {
    
    interface Book {
        id: number;
        titulo: string;
        autor: string;
        paginas: number;
        editorial: string;
    }

    const activePopup = ref<Boolean>(false);
    const myBook = ref<Book>(
        {
            id: 0,
            titulo: "",
            autor: "",
            paginas: 0,
            editorial: ""
        }
    )

    return {
        activePopup,
        myBook
    }
})
