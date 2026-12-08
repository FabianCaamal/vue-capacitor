<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { kPreloader } from 'konsta/vue'
import { Lock } from 'lucide-vue-next'
import { PasswordInput } from '@/components/core'
import { routesNames } from '@/router/routesNames'
import { useAuthStore } from '@/stores/auth.store'
import TurnstileWidget from '@/components/core/TurnstileWidget/TurnstileWidget.vue'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const turnstileSiteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY ?? ''

const isLoading = ref(false)
const loginError = ref('')
const password = ref('')
const captchaToken = ref('')
const captcha = ref<InstanceType<typeof TurnstileWidget> | null>(null)

const disabled = computed(() => !password.value || !captchaToken.value || isLoading.value)

async function handleLogin() {
  if (disabled.value) return
  loginError.value = ''
  try {
    isLoading.value = true
    await authStore.login(authStore.username, password.value)
    await router.push({ name: routesNames.home })
  } catch {
    loginError.value = 'No se pudo iniciar sesión. Inténtalo de nuevo.'
    captcha.value?.reset()
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div class="auth-form">
    <div class="auth-form__intro">
      <h1>Hola, {{ authStore.username }}</h1>
      <p>Ingresa tu contraseña para continuar.</p>
      <p v-if="route.query.expired" role="alert">Tu sesión venció. Inicia sesión nuevamente.</p>
    </div>

    <form class="auth-form__fields" @submit.prevent="handleLogin">
      <PasswordInput
        v-model="password"
        :icon="Lock"
        label="Contraseña"
        placeholder="Contraseña"
      />

      <TurnstileWidget ref="captcha" :site-key="turnstileSiteKey" @token="captchaToken = $event" />
      <p v-if="loginError" role="alert" class="text-sm text-fg-muted">{{ loginError }}</p>

      <button class="auth-form__submit" :disabled="disabled" type="submit">
        <span class="flex justify-center items-center gap-2">
          {{ isLoading ? 'Iniciando...' : 'Ingresar' }}
          <kPreloader v-if="isLoading" class="w-4 h-4 text-white" />
        </span>
      </button>
    </form>
  </div>
</template>
