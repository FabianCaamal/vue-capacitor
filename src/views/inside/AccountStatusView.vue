<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import { Motion } from 'motion-v'
import { kBlock, kBlockTitle, kButton, kCard, kList, kListItem } from 'konsta/vue'
import { FileText } from 'lucide-vue-next'
import { routesNames } from '@/router/routesNames'
import { useAccountStatementStore } from '@/stores/accountStatement.store'

import AccountSkeletonLoader from '@/components/modules/accountStatus/AccountSkeletonLoader.vue'
import AccountInfoCard from '@/components/modules/accountStatus/AccountInfoCard.vue'
import { formatCurrency } from '@/helpers/formatCurrency'

const $router = useRouter()
const accountStore = useAccountStatementStore()
const { summary, progressPago } = storeToRefs(accountStore)

const RADIUS = 34
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

const dashOffset = computed(() => {
  const pct = Math.min(Math.max(Number(progressPago.value) || 0, 0), 100)
  return CIRCUMFERENCE * (1 - pct / 100)
})

function clickAccountStatement() {
  $router.push({ name: routesNames.accountStatementDocument })
}

onMounted(() => {
  accountStore.load()
})
</script>

<template>
  <div class="mx-auto w-full max-w-3xl pt-4">
    <template v-if="accountStore.isLoading">
      <AccountSkeletonLoader />
    </template>

    <template v-else>
      <Motion
        :initial="{ opacity: 0, y: 16 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ duration: 0.4, delay: 0 }"
      >
        <kCard>
          <p class="text-sm text-fg-muted">Mi vehículo</p>
          <p class="text-base font-semibold">¿Cuánto llevo del contrato?</p>

          <div class="mt-3 flex items-center gap-4">
            <div class="relative h-21 w-21 shrink-0">
              <svg viewBox="0 0 84 84" class="h-full w-full -rotate-90" aria-hidden="true">
                <circle
                  cx="42"
                  cy="42"
                  :r="RADIUS"
                  fill="none"
                  stroke-width="8"
                  class="stroke-primary/10"
                />
                <circle
                  cx="42"
                  cy="42"
                  :r="RADIUS"
                  fill="none"
                  stroke-width="8"
                  stroke-linecap="round"
                  class="stroke-primary transition-[stroke-dashoffset] duration-700 ease-out"
                  :stroke-dasharray="CIRCUMFERENCE"
                  :stroke-dashoffset="dashOffset"
                />
              </svg>
              <span
                class="absolute inset-0 flex items-center justify-center text-lg font-semibold text-primary"
              >
                {{ progressPago }}%
              </span>
            </div>

            <div>
              <div class="flex items-end gap-1.5 text-primary">
                <span class="text-2xl leading-none font-semibold">
                  {{ formatCurrency(summary.mensualidadesTotales) }}
                </span>
                <span class="pb-0.5 text-sm leading-none font-semibold">MXN</span>
              </div>
              <p class="mt-1 text-sm text-slate-500">de tu contrato avanzado</p>
            </div>
          </div>
        </kCard>
      </Motion>

      <Motion
        :initial="{ opacity: 0, y: 16 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ duration: 0.4, delay: 0.1 }"
      >
        <AccountInfoCard />
      </Motion>

      <Motion
        :initial="{ opacity: 0, y: 16 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ duration: 0.4, delay: 0.2 }"
      >
        <kBlockTitle>Resumen de movimientos</kBlockTitle>

        <kList strong inset>
          <kListItem
            v-for="(movement, index) in accountStore.movementList"
            :key="index"
            :title="movement.title"
          >
            <template #after>
              <span :class="movement.afterClass">
                {{ formatCurrency(movement.after) }}
              </span>
            </template>
          </kListItem>
        </kList>
      </Motion>

      <Motion
        :initial="{ opacity: 0, y: 16 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ duration: 0.4, delay: 0.3 }"
      >
        <kBlock class="flex gap-2">
          <kButton class="rounded-xl" large @click="clickAccountStatement">
            <FileText class="h-5 w-5 mr-3" />
            <span>Ver estado de cuenta</span>
          </kButton>
        </kBlock>
      </Motion>
    </template>
  </div>
</template>
