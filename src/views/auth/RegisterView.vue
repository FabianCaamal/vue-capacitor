<script setup lang="ts">
import { kBlockFooter, kCheckbox } from 'konsta/vue'
import { ArrowRight } from 'lucide-vue-next'
import { routesNames } from '@/router/routesNames'
import { DateInput, TextInput } from '@/components/core'
</script>

<template>
  <div class="mb-10">
    <div class="mb-8">
      <h1 class="text-4xl font-bold text-fg">¡Bienvenido!</h1>
      <p class="text-fg-muted">Accede a tu cuenta para continuar</p>
    </div>

    <div class="flex flex-col gap-4 w-full">
      <TextInput label="Folio de contrato" placeholder="Ingresa tu folio" />

      <DateInput label="Fecha de nacimiento" placeholder="Selecciona tu fecha" />

      <div class="border border-line-soft bg-surface-muted rounded-xl p-4">
        <div class="flex items-center gap-4">
          <kCheckbox component="div" name="demo-media-checkbox" />

          <span class="text-fg-muted">No soy un robot</span>
        </div>
      </div>

      <button
        class="bg-primary text-white font-bold py-3 px-4 rounded-button"
        @click="$router.push({ name: routesNames.home })"
      >
        <span class="flex justify-center items-center gap-2">
          Registrarse
          <ArrowRight :size="18" />
        </span>
      </button>
    </div>

    <kBlockFooter class="mt-4! text-center">
      ¿Ya tienes cuenta?
      <button
        class="ml-1 font-semibold text-primary"
        @click="$router.push({ name: routesNames.login })"
      >
        Inicia sesión
      </button>
    </kBlockFooter>
  </div>
</template>
