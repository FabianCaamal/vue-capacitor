<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { kBlockFooter, kCheckbox, kPreloader } from 'konsta/vue'
import { ArrowRight, Lock, User } from 'lucide-vue-next'
import { TextInput } from '@/components/core'
import { routesNames } from '@/router/routesNames'
import { useAuthStore } from '@/stores/auth.store'

const router = useRouter()
const authStore = useAuthStore()

const isLoading = ref(false)
const form = ref({
  username: '',
  password: '',
})

const disabled = computed(() => !form.value.username || !form.value.password || isLoading.value)

async function handleLogin() {
  try {
    isLoading.value = true

    await authStore.login(form.value.username, form.value.password)
    router.push({ name: routesNames.home })
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div class="mb-10">
    <div class="mb-8">
      <h1 class="text-4xl font-bold text-fg">¡Bienvenido!</h1>
      <p class="text-fg-muted">Accede a tu cuenta para continuar</p>
    </div>

    <form class="flex flex-col gap-4 w-full mb-4" @submit.prevent="handleLogin">
      <TextInput
        v-model="form.username"
        :icon="User"
        label="Nombre de usuario"
        placeholder="Ingresa tu nombre de usuario"
      />

      <TextInput
        v-model="form.password"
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
        :class="{ 'opacity-70 cursor-not-allowed': disabled }"
        :disabled="disabled"
        type="submit"
      >
        <span class="flex justify-center items-center gap-2">
          {{ isLoading ? 'Iniciando...' : 'Iniciar sesión' }}
          <kPreloader v-if="isLoading" class="w-4 h-4 text-white" />
          <ArrowRight v-else :size="18" />
        </span>
      </button>
    </form>

    <kBlockFooter class="mt-4 text-center">
      ¿No tienes cuenta?
      <button
        class="ml-1 font-semibold text-primary"
        @click="$router.push({ name: routesNames.register })"
      >
        Regístrate
      </button>
    </kBlockFooter>
  </div>
</template>
