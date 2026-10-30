<script setup lang="ts">
import { kCheckbox } from "konsta/vue";
import { ArrowRight } from "lucide-vue-next";
import { DateInput, TextInput } from "@/components/core";
</script>

<template>
  <div class="mb-10">
    <div class="mb-8">
      <h1 class="text-4xl font-bold">¡Bienvenido!</h1>
      <p class="text-gray-600">Accede a tu cuenta para continuar</p>
    </div>

    <div class="flex flex-col gap-4 w-full">
      <TextInput label="Folio de contrato" placeholder="Ingresa tu folio" />

      <DateInput label="Fecha de nacimiento" placeholder="Selecciona tu fecha" />

      <div class="border border-blue-200/40 bg-gray-50 rounded-xl p-4">
        <div class="flex items-center gap-4">
          <kCheckbox component="div" name="demo-media-checkbox" />

          <span class="text-gray-600">No soy un robot</span>
        </div>
      </div>

      <button class="bg-primary text-white font-bold py-3 px-4 rounded-3xl">
        <span class="flex justify-center items-center gap-2">
          Registrarse
          <ArrowRight :size="18" />
        </span>
      </button>
    </div>
  </div>
</template>
