<script setup lang="ts">
import { kBlock, kButton } from "konsta/vue";

import { usePreferencesStore } from "@/stores/preferences.store";

const preferencesStore = usePreferencesStore();
</script>

<template>
  <div>
    <k-block strong>
      <h2 class="text-xl font-semibold">Bienvenido</h2>

      <p class="mt-2">Vue + TypeScript + Capacitor + Konsta UI</p>
    </k-block>

    <k-block class="space-y-4">
      <p>Idioma: {{ preferencesStore.language }}</p>

      <p>Tema: {{ preferencesStore.theme }}</p>

      <k-button @click="preferencesStore.setTheme('dark')"> Seleccionar tema oscuro </k-button>
      <k-button outline @click="preferencesStore.setTheme('light')">
        Seleccionar tema claro
      </k-button>
      <k-button outline @click="preferencesStore.setTheme('system')">
        Usar tema del sistema
      </k-button>
    </k-block>

    <kBlock v-for="i in 10" :key="i">
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni tenetur libero debitis quidem
      nobis, illo reprehenderit deserunt? Excepturi distinctio suscipit eum molestias architecto est
      ex impedit, fugit, facilis neque repellat.
    </kBlock>
  </div>
</template>
