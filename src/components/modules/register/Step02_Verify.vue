<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRegisterStore } from '@/stores/register.store'
import { TwoFaInput } from '@/components/core'

const registerStore = useRegisterStore()

const INPUT_ROWS = 6
const code2FA = ref('')
const codeExpirationInMin = ref(0)

const codeExpirationString = computed(() => {
  const minutes = Math.floor(codeExpirationInMin.value / 60_000)
  const seconds = Math.floor((codeExpirationInMin.value / 1_000) % 60)

  return `${minutes}:${seconds.toString().padStart(2, '0')}`
})
const btnDisabled = computed(() => {
  const isCodeComplete = code2FA.value.length === INPUT_ROWS
  const isCodeExpired = codeExpirationInMin.value === 0

  return !isCodeComplete || isCodeExpired
})

function startCodeExpirationTimer() {
  const interval = setInterval(() => {
    if (codeExpirationInMin.value > 0) codeExpirationInMin.value -= 1000
  }, 1000)

  onUnmounted(() => clearInterval(interval))
}

onMounted(() => {
  codeExpirationInMin.value = registerStore.expiration2FAInMin
  startCodeExpirationTimer()
})
</script>

<template>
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
      <span v-if="codeExpirationInMin === 0" class="text-red-500"> Código expirado </span>
      <span v-else class="text-fg-muted"> Vigencia del código: {{ codeExpirationString }} </span>
    </div>

    <button
      class="auth-form__submit"
      :disabled="btnDisabled"
      @click="registerStore.verify2FA(code2FA)"
    >
      Verificar código
    </button>
  </div>

  <div class="auth-form__alternate">
    No recibiste el código?
    <button class="ml-1 font-semibold text-primary" @click="registerStore.goToValidateStep()">
      Volver a validar contrato
    </button>
  </div>
</template>
