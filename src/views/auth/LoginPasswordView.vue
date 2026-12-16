<script setup lang="ts">
import { ref, computed } from 'vue'
import { awaitFunction } from '@/helpers/awaitFunction'
import { useRoute, useRouter } from 'vue-router'
import { kPreloader } from 'konsta/vue'
import { Lock } from 'lucide-vue-next'
import { PasswordInput, AppCaptcha, AlertError } from '@/components/core'
import { routesNames } from '@/router/routesNames'
import { useAuthStore } from '@/stores/auth.store'
import { isMockActive } from '@/mocks/config'
import SuccessMessage from '@/components/modules/login/SuccessMessage.vue'
import { getApiErrorMessage } from '@/helpers/getApiError'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const isLoading = ref(false)
const isSuccess = ref(false)
const SUCCESS_DISPLAY_MS = 1600

const password = ref('')
const captchaToken = ref('')

const captchaComponent = ref<InstanceType<typeof AppCaptcha> | null>(null)
const errorData = ref({
  showError: false,
  message: '',
})

const disabled = computed(
  () => !password.value || (!isMockActive && !captchaToken.value) || isLoading.value,
)

async function handleLogin() {
  if (disabled.value) return
  errorData.value.showError = false

  try {
    isLoading.value = true
    await authStore.login({
      username: authStore.username,
      password: password.value,
      captcha: captchaToken.value,
    })
    isSuccess.value = true

    await awaitFunction(SUCCESS_DISPLAY_MS)
    await router.push({ name: routesNames.home })
  } catch (error) {
    errorData.value = {
      showError: true,
      message: getApiErrorMessage(error),
    }
    captchaComponent.value?.reset()
  } finally {
    isLoading.value = false
  }
}

function handleUseAnotherAccount() {
  authStore.username = ''
  authStore.logout()
  void router.replace({ name: routesNames.login })
}
</script>

<template>
  <SuccessMessage v-if="isSuccess" />

  <div v-else class="auth-form">
    <AlertError
      v-model="errorData.showError"
      title="Error"
      :message="errorData.message"
      primaryButtonText="Cerrar"
    />

    <div class="auth-form__intro">
      <h1>Hola, {{ authStore.username }}</h1>
      <p>Ingresa tu contraseña para continuar.</p>
      <p v-if="route.query.expired" role="alert">Tu sesión venció. Inicia sesión nuevamente.</p>
    </div>

    <form class="auth-form__fields" @submit.prevent="handleLogin">
      <div class="mb-2">
        <PasswordInput
          class="mb-1!"
          v-model="password"
          :icon="Lock"
          label="Contraseña"
          placeholder="Contraseña"
        />
        <div class="text-end">
          <RouterLink
            class="text-sm text-primary font-semibold"
            :to="{ name: routesNames.recoveryPass }"
          >
            ¿Olvidaste tu contraseña?
          </RouterLink>
        </div>
      </div>

      <AppCaptcha
        v-if="!isMockActive"
        ref="captchaComponent"
        action="login"
        @token="captchaToken = $event"
      />

      <button class="auth-form__submit" :disabled="disabled" type="submit">
        <span class="flex justify-center items-center gap-2">
          {{ isLoading ? 'Iniciando...' : 'Ingresar' }}
          <kPreloader v-if="isLoading" class="w-4 h-4 text-white" />
        </span>
      </button>
    </form>

    <div class="auth-form__alternate">
      ¿No eres tú?
      <button
        class="ml-1 font-semibold text-primary"
        type="button"
        @click="handleUseAnotherAccount"
      >
        Usar otra cuenta
      </button>
    </div>
  </div>
</template>
