<script setup lang="ts">
import { kPage, kNavbar, kBlock, kButton } from "konsta/vue";

import { usePreferencesStore } from "@/stores/preferences.store";

const preferencesStore = usePreferencesStore();
</script>

<template>
  <k-page>
    <k-navbar title="Mi aplicación" />

    <k-block strong>
      <h2 class="text-xl font-semibold">Bienvenido</h2>

      <p class="mt-2">Vue + TypeScript + Capacitor + Konsta UI</p>
    </k-block>

    <k-block class="space-y-4">
      <p>Idioma: {{ preferencesStore.language }}</p>

      <k-button @click="preferencesStore.setTheme('dark')"> Seleccionar tema oscuro </k-button>
    </k-block>
  </k-page>
</template>
