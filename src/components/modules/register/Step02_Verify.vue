<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRegisterStore } from '@/stores/register.store'
import { TwoFaInput } from '@/components/core'

const registerStore = useRegisterStore()

const INPUT_ROWS = 6
const code2FA = ref('')
const codeExpiration = ref(0)

const codeExpirationString = computed(() => {
  const minutes = Math.floor(codeExpiration.value / 100 / 60)
  const seconds = Math.floor((codeExpiration.value / 100) % 60)

  return `${minutes}:${seconds.toString().padStart(2, '0')}`
})
const btnDisabled = computed(() => {
  const isCodeComplete = code2FA.value.length === INPUT_ROWS
  const isCodeExpired = codeExpiration.value === 0

  return !isCodeComplete || isCodeExpired
})

function startCodeExpirationTimer() {
  const interval = setInterval(() => {
    if (codeExpiration.value > 0) codeExpiration.value -= 100
  }, 1000)

  onUnmounted(() => clearInterval(interval))
}

onMounted(() => {
  codeExpiration.value = registerStore.expiration2FA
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
      <span v-if="codeExpiration === 0" class="text-red-500"> Código expirado </span>
      <span v-else class="text-fg-muted"> Vigencia del código: {{ codeExpirationString }} </span>
    </div>

    <button class="auth-form__submit" :disabled="btnDisabled" @click="registerStore.verify2FA()">
      Verificar código
    </button>
  </div>

  <div class="auth-form__alternate">
    No recibiste el código?
    <button class="ml-1 font-semibold text-primary">Volver a validar contrato</button>
  </div>
</template>
