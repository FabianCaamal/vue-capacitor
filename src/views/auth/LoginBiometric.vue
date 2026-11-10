<script setup lang="ts">
import { routesNames } from '@/router/routesNames'
import { kButton } from 'konsta/vue'
import { ScanFace } from 'lucide-vue-next'
</script>

<template>
  <div class="flex h-full w-full flex-col gap-2 items-end justify-end">
    <kButton rounded class="h-12"> <ScanFace class="mr-2" /> Ingresar con Face ID</kButton>
    <kButton clear rounded @click="$router.replace({ name: routesNames.login })"
      >Ingresar con contraseña</kButton
    >
  </div>
</template>
