<script setup lang="ts">
import { Lock } from 'lucide-vue-next'
import { routesNames } from '@/router/routesNames'
import { DateInput, TextInput, AppCaptcha } from '@/components/core'
import { ref } from 'vue'

const captchaToken = ref('')
const captcha = ref<InstanceType<typeof AppCaptcha> | null>(null)
</script>

<template>
  <div class="auth-form">
    <div class="auth-form__intro">
      <h1>Regístrate</h1>
      <p>Ingresa los datos de tu contrato para continuar.</p>
    </div>

    <div class="auth-form__fields">
      <TextInput label="Folio de contrato" placeholder="Folio de contrato" />

      <DateInput label="Fecha de nacimiento" placeholder="Fecha de nacimiento (DD/MM/AAAA)" />

      <AppCaptcha ref="captcha" @token="captchaToken = $event" />

      <button class="auth-form__submit" @click="$router.push({ name: routesNames.home })">
        Registrarse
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
