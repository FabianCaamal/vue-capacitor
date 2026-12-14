<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { kPreloader } from 'konsta/vue'
import { AlertError } from '@/components/core'
import { useRegisterStore } from '@/stores/register.store'
import { TwoFaInput } from '@/components/core'

const registerStore = useRegisterStore()

const INPUT_ROWS = 6
const code2FA = ref('')
const isLoading = ref(false)
const showAlert = ref(false)
const codeExpirationInSec = ref(0)

const codeExpirationString = computed(() => {
  const minutes = Math.floor(codeExpirationInSec.value / 60)
  const seconds = Math.floor(codeExpirationInSec.value % 60)

  return `${minutes}:${seconds.toString().padStart(2, '0')}`
})
const btnDisabled = computed(() => {
  const isCodeComplete = code2FA.value.length === INPUT_ROWS
  const isCodeExpired = codeExpirationInSec.value === 0

  return !isCodeComplete || isCodeExpired || isLoading.value
})

function startCodeExpirationTimer() {
  const interval = setInterval(() => {
    if (codeExpirationInSec.value > 0) {
      codeExpirationInSec.value -= 1
      return
    }

    clearInterval(interval)
  }, 1_000)

  onUnmounted(() => clearInterval(interval))
}
async function submitForm() {
  try {
    isLoading.value = true
    await registerStore.verify2FA(code2FA.value)
  } catch {
    showAlert.value = true
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  codeExpirationInSec.value = registerStore.expiration2FAInSeconds
  startCodeExpirationTimer()
})
</script>

<template>
  <div>
    <AlertError
      v-model="showAlert"
      message="El código no es válido o ha expirado. Verifica los datos o solicita uno nuevo."
    />

    <div class="auth-form__intro">
      <h1>Verifica tu identidad</h1>
      <p>
        Si tus datos son correctos, recibirás un código <br />
        en tu correo registrado.
      </p>
    </div>

    <div class="auth-form__fields">
      <TwoFaInput v-model="code2FA" :rows="INPUT_ROWS" />

      <div class="text-center mb-5">
        <span v-if="codeExpirationInSec === 0" class="text-red-500"> Código expirado </span>
        <span v-else class="text-fg-muted"> Vigencia del código: {{ codeExpirationString }} </span>
      </div>

      <button class="auth-form__submit" :disabled="btnDisabled" @click="submitForm()">
        {{ isLoading ? 'Verificando...' : 'Verificar código' }}
        <kPreloader v-if="isLoading" class="w-4 h-4 text-white" />
      </button>
    </div>

    <div class="auth-form__alternate">
      No recibiste el código?
      <button class="ml-1 font-semibold text-primary" @click="registerStore.goToValidateStep()">
        Volver a validar contrato
      </button>
    </div>
  </div>
</template>
