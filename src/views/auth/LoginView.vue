<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { kCheckbox } from "konsta/vue";
import { ArrowRight, Lock, User } from "lucide-vue-next";
import { TextInput } from "@/components/core";
import { routesNames } from "@/router/routesNames";
import { useAuthStore } from "@/stores/auth.store";
import { usePreferencesStore } from "@/stores/preferences.store";

const router = useRouter();
const authStore = useAuthStore();
const preferencesStore = usePreferencesStore();

const username = ref("");
const password = ref("");

function handleLogin() {
  authStore.login(username.value, password.value);
  router.push({ name: routesNames.home });

  setTimeout(() => {
    preferencesStore.setPageTransition("slide");
  }, 1000);
}
</script>

<template>
  <div class="mb-10">
    <div class="mb-8">
      <h1 class="text-4xl font-bold text-fg">¡Bienvenido!</h1>
      <p class="text-fg-muted">Accede a tu cuenta para continuar</p>
    </div>

    <div class="flex flex-col gap-4 w-full mb-4">
      <TextInput
        v-model="username"
        :icon="User"
        label="Nombre de usuario"
        placeholder="Ingresa tu nombre de usuario"
      />

      <TextInput
        v-model="password"
        :icon="Lock"
        label="Contraseña"
        placeholder="Ingresa tu contraseña"
        type="password"
      />

      <div class="border border-line-soft bg-surface-muted rounded-xl p-4">
        <div class="flex items-center gap-4">
          <kCheckbox component="div" name="demo-media-checkbox" />

          <span class="text-fg-muted">No soy un robot</span>
        </div>
      </div>

      <button
        class="bg-primary text-white font-bold py-3 px-4 rounded-button"
        :class="{ 'opacity-70 cursor-not-allowed': !username || !password }"
        :disabled="!username || !password"
        @click="handleLogin"
      >
        <span class="flex justify-center items-center gap-2">
          Iniciar sesión
          <ArrowRight :size="18" />
        </span>
      </button>
    </div>

    <kBlockFooter class="mt-4 text-center">
      ¿Ya tienes cuenta?
      <button
        class="ml-1 font-semibold text-brand"
        @click="$router.push({ name: routesNames.register })"
      >
        Inicia sesión
      </button>
    </kBlockFooter>
  </div>
</template>
