<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { kBlockFooter, kCheckbox, kPreloader } from 'konsta/vue'
import { ArrowRight, Check, Lock, User } from 'lucide-vue-next'
import { Motion } from 'motion-v'
import { PasswordInput, TextInput } from '@/components/core'
import { routesNames } from '@/router/routesNames'
import { useAuthStore } from '@/stores/auth.store'

const router = useRouter()
const authStore = useAuthStore()

const SUCCESS_DISPLAY_MS = 1600

const isLoading = ref(false)
const isSuccess = ref(false)
const form = ref({
  username: '',
  password: '',
  captcha: false,
})

const disabled = computed(() => {
  const { username, password, captcha } = form.value
  return !username || !password || !captcha || isLoading.value
})

async function handleLogin() {
  try {
    isLoading.value = true

    await authStore.login(form.value.username, form.value.password)
    isSuccess.value = true
    await new Promise((resolve) => setTimeout(resolve, SUCCESS_DISPLAY_MS))
    await router.push({ name: routesNames.home })
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <Motion
    v-if="isSuccess"
    class="flex flex-col items-center justify-center gap-4 py-10 text-center"
    :initial="{ opacity: 0, y: 16 }"
    :animate="{ opacity: 1, y: 0 }"
    :transition="{ duration: 0.4 }"
  >
    <Motion
      class="grid h-24 w-24 place-items-center rounded-full bg-check-soft text-check"
      :initial="{ scale: 0 }"
      :animate="{ scale: 1 }"
      :transition="{ type: 'spring', stiffness: 260, damping: 16, delay: 0.1 }"
    >
      <Motion
        as="span"
        :initial="{ scale: 0, rotate: -45 }"
        :animate="{ scale: 1, rotate: 0 }"
        :transition="{ type: 'spring', stiffness: 300, damping: 14, delay: 0.35 }"
      >
        <Check :size="48" :stroke-width="3" />
      </Motion>
    </Motion>

    <Motion
      :initial="{ opacity: 0, y: 8 }"
      :animate="{ opacity: 1, y: 0 }"
      :transition="{ duration: 0.4, delay: 0.5 }"
    >
      <h1 class="text-3xl font-bold text-fg">¡Inicio de sesión exitoso!</h1>
      <p class="text-fg-muted">Redirigiendo a tu inicio...</p>
    </Motion>
  </Motion>

  <div v-else class="mb-4">
    <div class="mb-6">
      <h1 class="text-4xl font-bold text-fg">¡Bienvenido!</h1>
      <p class="text-fg-muted">Accede a tu cuenta para continuar</p>
    </div>

    <form class="flex flex-col gap-3 w-full mb-4" @submit.prevent="handleLogin">
      <TextInput
        v-model="form.username"
        :icon="User"
        label="Nombre de usuario"
        placeholder="Ingresa tu nombre de usuario"
      />

      <PasswordInput
        v-model="form.password"
        :icon="Lock"
        label="Contraseña"
        placeholder="Ingresa tu contraseña"
      />

      <div
        class="border border-line-soft bg-surface-muted rounded-xl p-4"
        @click="form.captcha = !form.captcha"
      >
        <div class="flex items-center gap-4">
          <kCheckbox component="div" name="demo-media-checkbox" :checked="form.captcha" />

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
