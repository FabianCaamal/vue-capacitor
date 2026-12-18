<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { kBadge, kCard, kList, kListItem } from 'konsta/vue'
import { useAccountStatementStore } from '@/stores/accountStatement.store'
import { formatCurrency } from '@/helpers/formatCurrency'

const accountStore = useAccountStatementStore()
const { summary, progressPercent, contratoData: dataList } = storeToRefs(accountStore)

const isUpToDate = computed(() => Number(progressPercent.value) >= 100)
const statusLabel = computed(() => (isUpToDate.value ? 'Al corriente' : 'Saldo pendiente'))
const statusColors = computed(() =>
  isUpToDate.value
    ? { bg: 'bg-green-500/20', text: 'text-green-700' }
    : { bg: 'bg-amber-500/20', text: 'text-amber-700' },
)
</script>

<template>
  <kCard>
    <div class="flex items-start justify-between gap-3">
      <div>
        <p class="text-lg text-fg-muted">Mis pagos</p>
      </div>
      <kBadge :colors="statusColors" class="px-2!">{{ statusLabel }}</kBadge>
    </div>

    <div class="mt-4 flex items-baseline justify-between">
      <span class="text-3xl leading-none font-extrabold text-emerald-700">
        {{ progressPercent }}%
      </span>
      <span class="text-sm text-fg-muted">pagado al corte</span>
    </div>

    <div class="mt-2 h-2.5 overflow-hidden rounded-full bg-emerald-600/15">
      <div
        class="h-full rounded-full bg-emerald-600 transition-[width] duration-700 ease-out"
        :style="{ width: `${progressPercent}%` }"
      />
    </div>

    <div class="mt-4 grid grid-cols-2 gap-4">
      <div class="relative pr-4 hairline-r">
        <p class="text-sm text-fg-muted">Total pagado</p>
        <p class="mt-1 text-xl leading-none font-bold">
          {{ formatCurrency(summary.totalPagado) }}
        </p>
      </div>

      <div class="pl-2 text-right">
        <p class="text-sm text-fg-muted">Saldo al corte</p>
        <p class="mt-1 text-xl leading-none font-bold">
          {{ formatCurrency(summary.saldoActual) }}
        </p>
      </div>
    </div>

    <div class="relative my-4 h-px hairline-b" />

    <kList strong class="my-0! px-0!">
      <kListItem v-for="(movement, index) in dataList" :key="index" :title="movement.title">
        <template #after>
          <span v-if="movement.value" class="text-md font-bold">{{ movement.value }}</span>
          <span v-else-if="movement.status">
            <kBadge :colors="{ bg: 'bg-green-500/20', text: 'text-green-600' }" class="px-2!">
              {{ movement.status }}
            </kBadge>
          </span>
        </template>
      </kListItem>
    </kList>
  </kCard>
</template>
