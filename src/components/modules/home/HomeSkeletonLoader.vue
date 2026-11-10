<script setup lang="ts">
import { kCard } from 'konsta/vue'
</script>

<template>
  <div role="status" aria-busy="true" aria-live="polite">
    <span class="sr-only">Cargando...</span>

    <kCard class="mx-safe-0" aria-hidden="true">
      <div class="flex items-center justify-between gap-3">
        <div class="flex flex-col gap-2">
          <div class="skeleton h-3 w-14"></div>
          <div class="skeleton h-6 w-36"></div>
        </div>
        <div class="flex flex-col gap-2">
          <div class="skeleton h-3 w-14"></div>
          <div class="skeleton h-6 w-20 rounded-pill"></div>
        </div>
      </div>

      <div class="my-3 h-px bg-divider"></div>

      <div class="flex items-start justify-between gap-3">
        <div class="flex flex-1 flex-col gap-2">
          <div class="skeleton h-3 w-20"></div>
          <div class="skeleton h-7 w-28"></div>
        </div>
        <div class="flex flex-1 flex-col gap-2">
          <div class="skeleton h-3 w-20"></div>
          <div class="skeleton h-4 w-24"></div>
          <div class="skeleton h-4 w-20"></div>
        </div>
      </div>
    </kCard>

    <section class="mt-3 grid grid-cols-3 gap-1" aria-hidden="true">
      <kCard v-for="n in 3" :key="n" class="mx-safe-2!">
        <div class="flex flex-col items-center justify-center gap-2">
          <div class="skeleton h-10.5 w-10.5 rounded-full"></div>
          <div class="skeleton h-3 w-14"></div>
        </div>
      </kCard>
    </section>
  </div>
</template>
