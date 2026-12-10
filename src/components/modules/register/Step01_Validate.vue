<script setup lang="ts">
import { ref, computed } from 'vue'
import { storeToRefs } from 'pinia'
import { Lock, UserKey } from 'lucide-vue-next'
import { routesNames } from '@/router/routesNames'
import { TextInput, AppCaptcha } from '@/components/core'
import { useRegisterStore } from '@/stores/register.store'

const registerStore = useRegisterStore()
const { folioContrato, curp } = storeToRefs(registerStore)

const captchaToken = ref('')

const disabledBtn = computed(() => !captchaToken.value || !folioContrato.value || !curp.value)
</script>

<template>
  <div class="auth-form__intro">
    <h1>Regístrate</h1>
    <p>Ingresa los datos de tu contrato para continuar.</p>
  </div>

  <div class="auth-form__fields">
    <TextInput v-model="curp" label="CURP" placeholder="CURP" :icon="UserKey" />

    <TextInput v-model="folioContrato" label="Folio de contrato" placeholder="Folio de contrato" />

    <AppCaptcha ref="captcha" @token="captchaToken = $event" />

    <button
      class="auth-form__submit"
      :disabled="disabledBtn"
      @click="registerStore.validateContract()"
    >
      Validar contrato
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
