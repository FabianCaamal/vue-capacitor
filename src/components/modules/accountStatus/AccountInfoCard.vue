<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { kBadge, kCard } from 'konsta/vue'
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
        <p class="text-sm text-slate-500">Mis pagos</p>
        <!-- <p class="text-base font-semibold">¿Voy al corriente?</p> -->
      </div>
      <kBadge :colors="statusColors" class="px-2!">{{ statusLabel }}</kBadge>
    </div>

    <div class="mt-4 flex items-baseline justify-between">
      <span class="text-3xl leading-none font-extrabold text-emerald-700">
        {{ progressPercent }}%
      </span>
      <span class="text-sm text-slate-500">pagado al corte</span>
    </div>

    <div class="mt-2 h-2.5 overflow-hidden rounded-full bg-emerald-600/15">
      <div
        class="h-full rounded-full bg-emerald-600 transition-[width] duration-700 ease-out"
        :style="{ width: `${progressPercent}%` }"
      />
    </div>

    <div class="mt-4 grid grid-cols-2 gap-4">
      <div class="relative pr-4 hairline-r">
        <p class="text-sm text-slate-500">Total pagado</p>
        <p class="mt-0.5 text-xl leading-none font-bold">
          {{ formatCurrency(summary.totalPagado) }}
        </p>
      </div>
      <div class="pl-2 text-right">
        <p class="text-sm text-slate-500">Saldo al corte</p>
        <p class="mt-0.5 text-xl leading-none font-bold">
          {{ formatCurrency(summary.saldoActual) }}
        </p>
      </div>
    </div>

    <div class="relative my-3 h-px hairline-b" />

    <div>
      <template v-for="(item, index) in dataList" :key="index">
        <div class="flex items-center justify-between py-1">
          <span class="text-sm text-slate-500">{{ item.title }}</span>
          <span v-if="item.value" class="text-sm font-semibold">{{ item.value }}</span>
          <kBadge
            v-else-if="item.status"
            :colors="{ bg: 'bg-green-500/20', text: 'text-green-700' }"
            class="px-2!"
          >
            {{ item.status }}
          </kBadge>
        </div>
      </template>
    </div>
  </kCard>
</template>
