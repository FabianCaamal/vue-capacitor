<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { kBadge, kCard, kList, kListItem } from 'konsta/vue'
import { useAccountStatementStore } from '@/stores/accountStatement.store'
import { formatCurrency } from '@/helpers/formatCurrency'

const accountStore = useAccountStatementStore()
const { summary, progressPercent, accountMovements } = storeToRefs(accountStore)

const isUpToDate = computed(() => Number(progressPercent.value) >= 100)
const statusLabel = computed(() => (isUpToDate.value ? 'Al corriente' : 'Saldo pendiente'))
const statusColors = computed(() =>
  isUpToDate.value
    ? { bg: 'bg-green-500/20', text: 'text-green-700' }
    : { bg: 'bg-amber-500/20', text: 'text-amber-700' },
)

const contratoData = computed(() => {
  const data = accountMovements.value
  return [
    { title: 'Contrato', value: data?.folioContrato },
    { title: 'Grupo', value: data?.grupo },
    { title: 'Integrante', value: data?.integrante },
    { title: 'Situación', status: data?.situacionContrato },
    { title: 'Plan', value: data?.plan?.nombrePlan },
    { title: 'Plazo', value: data?.plan?.plazo },
    { title: 'Distribuidor', value: data?.distribuidora },
  ]
})
</script>

<template>
  <kCard>
    <div class="flex items-start justify-between gap-3">
      <div>
        <p class="text-lg text-fg-muted">Mis pagos</p>
      </div>
      <kBadge :colors="statusColors" class="px-2!">{{ statusLabel }}</kBadge>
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
      <kListItem v-for="(movement, index) in contratoData" :key="index" :title="movement.title">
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
