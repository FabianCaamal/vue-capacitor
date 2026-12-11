<script setup lang="ts">
import { ref, computed } from 'vue'
import { storeToRefs } from 'pinia'
import { Lock, UserKey } from 'lucide-vue-next'
import { kPreloader } from 'konsta/vue'
import { routesNames } from '@/router/routesNames'
import { TextInput, AppCaptcha, AlertError } from '@/components/core'
import { useRegisterStore } from '@/stores/register.store'
import type { BaseApiResponse } from '@/models/BaseApiResponse'

const registerStore = useRegisterStore()
const { folioContrato, curp } = storeToRefs(registerStore)

const isLoading = ref(false)
const captchaToken = ref('')
const messageError = ref({
  show: false,
  text: '',
})

const disabledBtn = computed(() => !captchaToken.value || !folioContrato.value || !curp.value)

async function submitForm() {
  try {
    isLoading.value = true
    messageError.value = {
      show: false,
      text: '',
    }

    await registerStore.validateContract()
  } catch (error: any) {
    const errorData = error?.response?.data as BaseApiResponse<null>

    messageError.value = {
      show: true,
      text: errorData?.message || 'Ocurrió un error al validar el contrato.',
    }
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div class="auth-form__intro">
    <h1>Regístrate</h1>
    <p>Ingresa los datos de tu contrato para continuar.</p>
  </div>

  <AlertError v-model="messageError.show" :message="messageError.text" />

  <div class="auth-form__fields">
    <TextInput v-model="curp" label="CURP" placeholder="CURP" :icon="UserKey" />

    <TextInput v-model="folioContrato" label="Folio de contrato" placeholder="Folio de contrato" />

    <AppCaptcha ref="captcha" @token="captchaToken = $event" />

    <button class="auth-form__submit" :disabled="disabledBtn || isLoading" @click="submitForm()">
      {{ isLoading ? 'Validando...' : 'Validar contrato' }}
      <kPreloader v-if="isLoading" class="w-4 h-4 text-white" />
    </button>
  </div>

  <div class="auth-form__alternate">
    ¿Ya tienes cuenta?
    <button
      class="ml-1 font-semibold text-primary"
      @click="$router.push({ name: routesNames.login })"
    >
      Inicia sesión
    </button>
  </div>

  <div class="auth-form__security">
    <Lock :size="22" aria-hidden="true" />
    <p>Tus datos están protegidos<br />con altos estándares de seguridad.</p>
  </div>
</template>
