<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { kPreloader } from 'konsta/vue'
import { Lock, User } from 'lucide-vue-next'
import { PasswordInput, TextInput, AppCaptcha, AlertError } from '@/components/core'
import { routesNames } from '@/router/routesNames'
import { useAuthStore } from '@/stores/auth.store'
import { isMockActive } from '@/mocks/config'
import { awaitFunction } from '@/helpers/awaitFunction'
import SuccessMessage from '@/components/modules/login/SuccessMessage.vue'
import { getApiErrorMessage } from '@/helpers/getApiError'

const router = useRouter()
const authStore = useAuthStore()

const SUCCESS_DISPLAY_MS = 1600

const isLoading = ref(false)
const isSuccess = ref(false)
const loginError = ref({
  message: '',
  showDialog: false,
})

const captchaToken = ref('')
const captchaRef = ref<InstanceType<typeof AppCaptcha> | null>(null)
const form = ref({
  username: '',
  password: '',
})

const disabled = computed(() => {
  const { username, password } = form.value
  return !username || !password || (!isMockActive && !captchaToken.value) || isLoading.value
})

async function handleLogin() {
  if (disabled.value) return
  loginError.value = { message: '', showDialog: false }

  try {
    isLoading.value = true

    await authStore.login({
      username: form.value.username,
      password: form.value.password,
      captcha: captchaToken.value,
    })

    isSuccess.value = true

    await awaitFunction(SUCCESS_DISPLAY_MS)
    await router.push({ name: routesNames.home })
  } catch (error) {
    isSuccess.value = false
    loginError.value = {
      showDialog: true,
      message: getApiErrorMessage(error),
    }
    captchaRef.value?.reset()
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <SuccessMessage v-if="isSuccess" />

  <div v-else class="auth-form">
    <div class="auth-form__intro">
      <h1>Inicia sesión</h1>
      <p>Consulta tu contrato y tus pagos de forma segura.</p>
    </div>

    <form class="auth-form__fields" @submit.prevent="handleLogin">
      <TextInput
        v-model="form.username"
        :icon="User"
        label="Nombre de usuario"
        placeholder="Nombre de usuario"
      />

      <div class="mb-2">
        <PasswordInput
          class="mb-2!"
          v-model="form.password"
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
        ref="captchaRef"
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
      ¿No tienes cuenta?
      <button
        class="ml-1 font-semibold text-primary"
        @click="$router.push({ name: routesNames.register })"
      >
        Regístrate
      </button>
    </div>

    <div class="auth-form__security">
      <Lock :size="22" aria-hidden="true" />
      <p>Tus datos están protegidos<br />con altos estándares de seguridad.</p>
    </div>
  </div>

  <AlertError
    v-model="loginError.showDialog"
    title="Error"
    :message="loginError.message"
    primaryButtonText="Cerrar"
  />
</template>
