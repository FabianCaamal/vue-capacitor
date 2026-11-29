<script setup lang="ts">
import { kCheckbox } from 'konsta/vue'
import { Lock } from 'lucide-vue-next'
import { routesNames } from '@/router/routesNames'
import { DateInput, TextInput } from '@/components/core'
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

      <div class="border border-line-soft bg-surface-muted rounded-xl p-4">
        <div class="flex items-center gap-4">
          <kCheckbox component="div" name="demo-media-checkbox" />

          <span class="text-fg-muted">No soy un robot</span>
        </div>
      </div>

      <button
        class="auth-form__submit"
        @click="$router.push({ name: routesNames.home })"
      >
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

<style scoped src="./auth-form.css"></style>
