<script setup lang="ts">
import { ref, computed } from 'vue'
import { kPreloader } from 'konsta/vue'
import { User } from 'lucide-vue-next'
import { routesNames } from '@/router/routesNames'
import { AlertError, AppCaptcha, TextInput } from '@/components/core'
import { useRecoveryPassStore } from '@/stores/recoveryPass.store'

const recoveryStore = useRecoveryPassStore()

const username = ref('')
const captchaToken = ref('')
const isLoading = ref(false)
const showAlert = ref(false)

const disabled = computed(() => !username.value || !captchaToken.value)

async function handleLogin() {
  try {
    if (disabled.value) return
    isLoading.value = true

    await recoveryStore.get2FA(username.value)
  } catch {
    showAlert.value = true
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div>
    <AlertError
      v-model="showAlert"
      message="Ocurrió un error al intentar recuperar la contraseña. Verifica los datos e intenta nuevamente."
    />

    <div class="auth-form__intro">
      <h1>Recuperar contraseña</h1>
    </div>

    <form class="auth-form__fields" @submit.prevent="handleLogin">
      <TextInput
        class="mb-3!"
        v-model="username"
        :icon="User"
        label="Usuario o correo electrónico"
        placeholder="Usuario o correo electrónico"
      />

      <AppCaptcha ref="captchaComponent" action="password-reset" @token="captchaToken = $event" />

      <button class="auth-form__submit" :disabled="disabled" type="submit">
        <span class="flex justify-center items-center gap-2">
          {{ isLoading ? 'Validando...' : 'Recuperar' }}
          <kPreloader v-if="isLoading" class="w-4 h-4 text-white" />
        </span>
      </button>
    </form>

    <div class="auth-form__alternate">
      <RouterLink class="font-semibold text-primary" :to="{ name: routesNames.login }">
        Volver a iniciar sesión
      </RouterLink>
    </div>
  </div>
</template>
