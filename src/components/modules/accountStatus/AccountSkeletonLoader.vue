<script setup lang="ts">
import { kBlock, kCard, kList, kListItem } from 'konsta/vue'
</script>

<template>
  <div role="status" aria-busy="true" aria-live="polite">
    <span class="sr-only">Cargando...</span>

    <div aria-hidden="true">
      <kCard>
        <div class="space-y-5">
          <div>
            <div class="skeleton h-3.5 w-28"></div>
            <div class="skeleton mt-3 h-8 w-44"></div>
            <div class="skeleton mt-4 h-4 w-56"></div>
          </div>

          <div class="flex items-center gap-3">
            <div class="skeleton h-5 flex-1 rounded-full"></div>
            <div class="skeleton h-5 w-12"></div>
          </div>

          <div class="h-px bg-divider"></div>

          <div class="grid grid-cols-2 gap-4">
            <div class="space-y-2 pr-4">
              <div class="skeleton h-4 w-24"></div>
              <div class="skeleton h-7 w-28"></div>
            </div>
            <div class="space-y-2 pl-4">
              <div class="skeleton h-4 w-24"></div>
              <div class="skeleton h-7 w-28"></div>
            </div>
          </div>
        </div>
      </kCard>

      <div class="skeleton mx-4 mt-6 mb-2 h-4 w-24"></div>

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

      <kBlock>
        <div class="skeleton h-12 w-full rounded-full"></div>
      </kBlock>
    </div>
  </div>
</template>
