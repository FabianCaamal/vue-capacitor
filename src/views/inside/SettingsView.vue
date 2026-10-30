<script setup lang="ts">
import { kBlock, kButton } from "konsta/vue";

import { useRouter } from "vue-router";
import { routesNames } from "@/router/routesNames";
import { useAuthStore } from "@/stores/auth.store";
import { usePreferencesStore } from "@/stores/preferences.store";

const router = useRouter();
const authStore = useAuthStore();
const preferencesStore = usePreferencesStore();

function handleLogout() {
  authStore.logout();
  router.push({ name: routesNames.login });
}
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
      <k-button outline @click="handleLogout"> Cerrar sesión </k-button>
    </k-block>
  </div>
</template>
