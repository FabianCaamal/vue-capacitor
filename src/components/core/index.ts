import { defineAsyncComponent } from "vue";

export const TextInput = defineAsyncComponent(() => import("./TextInput/TextInput.vue"));
export const DateInput = defineAsyncComponent(() => import("./DateInput/DateInput.vue"));
