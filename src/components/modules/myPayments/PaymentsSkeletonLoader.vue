<script setup lang="ts">
import { kCard, kList, kListItem } from 'konsta/vue'
</script>

<template>
  <div role="status" aria-busy="true" aria-live="polite">
    <span class="sr-only">Cargando...</span>

    <div aria-hidden="true">
      <kCard>
        <div class="skeleton h-3.5 w-32"></div>

        <div class="mt-2 flex items-baseline justify-between">
          <div class="skeleton h-7 w-44"></div>
          <div class="skeleton h-4 w-9"></div>
        </div>

        <div class="skeleton mt-3 h-1 w-full rounded-full"></div>
      </kCard>

      <div class="skeleton mx-4 mt-6 mb-2 h-4 w-12"></div>

      <kList strong inset>
        <kListItem v-for="n in 4" :key="n">
          <template #media>
            <div class="skeleton h-7 w-7 rounded-full"></div>
          </template>
          <template #title>
            <div class="skeleton h-4 w-32"></div>
          </template>
          <template #footer>
            <div class="skeleton mt-1 h-3 w-20"></div>
          </template>
          <template #after>
            <div class="skeleton h-4 w-16"></div>
          </template>
        </kListItem>
      </kList>
    </div>
  </div>
</template>
