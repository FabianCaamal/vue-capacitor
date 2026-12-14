<script setup lang="ts">
import { ref, computed } from 'vue'
import { storeToRefs } from 'pinia'
import { Lock, UserKey } from 'lucide-vue-next'
import { kPreloader } from 'konsta/vue'
import { validInput } from '@/helpers/validInput'
import { getApiErrorMessage } from '@/helpers/getApiError'
import { routesNames } from '@/router/routesNames'
import { TextInput, AppCaptcha, AlertError } from '@/components/core'
import { useRegisterStore } from '@/stores/register.store'

const registerStore = useRegisterStore()
const { folioContrato, curp } = storeToRefs(registerStore)

const isLoading = ref(false)
const captchaToken = ref('')
const messageError = ref({
  show: false,
  text: '',
})

const curpError = computed((): string => {
  const curpValue = curp.value

  if (curpValue.length === 0) return ''

  if (curpValue.length < 18) return 'CURP incompleta'

  if (!validInput.isValidCurp(curpValue)) return 'Formato de CURP inválido'

  return ''
})
const disabledBtn = computed((): boolean => {
  return !captchaToken.value || !folioContrato.value || !curp.value || !!curpError.value
})

function normalizeCURP(newData: string) {
  curp.value = newData.trim().toUpperCase()
}
async function submitForm() {
  try {
    isLoading.value = true

    await registerStore.validateContract(captchaToken.value)
  } catch (error) {
    messageError.value = {
      show: true,
      text: getApiErrorMessage(error),
    }
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div>
    <AlertError v-model="messageError.show" :message="messageError.text" />

    <div class="auth-form__intro">
      <h1>Regístrate</h1>
      <p>Ingresa los datos de tu contrato para continuar.</p>
    </div>

    <div class="auth-form__fields">
      <TextInput
        :model-value="curp"
        label="CURP"
        placeholder="CURP"
        :icon="UserKey"
        :max-length="18"
        :text-error="curpError"
        @update:model-value="normalizeCURP"
      />

      <TextInput
        v-model="folioContrato"
        label="Folio de contrato"
        placeholder="Folio de contrato"
      />

      <AppCaptcha ref="captcha" action="register_validate" @token="captchaToken = $event" />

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
  </div>
</template>
