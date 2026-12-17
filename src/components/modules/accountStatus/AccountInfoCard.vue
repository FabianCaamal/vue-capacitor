<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { kBadge, kCard } from 'konsta/vue'
import { useAccountStatementStore } from '@/stores/accountStatement.store'
import { useContractStore } from '@/stores/contract.store'
import { formatCurrency } from '@/helpers/formatCurrency'

const accountStore = useAccountStatementStore()
const contratoStore = useContractStore()
const { summary, progressPercent, contratoData: dataList } = storeToRefs(accountStore)
</script>

<template>
  <kCard>
    <div class="space-y-5">
      <div>
        <p class="text-xs font-semibold tracking-[0.14em] uppercase">Saldo actual</p>

        <div class="mt-2 flex items-end gap-2 text-primary">
          <span class="text-3xl leading-none font-extrabold sm:text-4xl">
            {{ formatCurrency(contratoStore.contract?.pagos.importeActual) }}
          </span>
          <span class="pb-1 text-xl leading-none font-extrabold"> MXN </span>
        </div>
      </div>

      <div class="flex items-center gap-3">
        <div class="h-5 flex-1 overflow-hidden rounded-full bg-[#d8e7ff]">
          <div class="h-full rounded-full bg-primary" :style="{ width: `${progressPercent}%` }" />
        </div>
        <span class="min-w-12 text-right text-lg font-extrabold text-primary">
          {{ progressPercent }}%
        </span>
      </div>

      <div class="grid grid-cols-2 gap-4">
        <div class="pr-4 relative hairline-r">
          <p class="text-base font-medium">Total pagado</p>
          <p class="mt-1 text-2xl leading-none font-extrabold text-primary sm:text-3xl">
            {{ formatCurrency(summary.totalPagado) }}
          </p>
        </div>

        <div class="pl-4">
          <p class="text-base font-medium">Total del plan</p>
          <p class="mt-1 text-2xl leading-none font-extrabold text-primary sm:text-3xl">
            {{ summary.totalPlan }} meses
          </p>
        </div>
      </div>

      <div class="h-px relative hairline-b" />
    </div>

    <div class="mt-1">
      <template v-for="(item, index) in dataList" :key="index">
        <div class="flex justify-between items-center py-1">
          <span class="text-md font-medium">{{ item.title }}</span>
          <span v-if="item.value" class="text-lg font-bold">{{ item.value }}</span>
          <span v-else-if="item.status">
            <kBadge :colors="{ bg: 'bg-green-500/20', text: 'text-green-600' }" class="px-2!">
              {{ item.status }}
            </kBadge>
          </span>
        </div>
      </template>
    </div>
  </kCard>
</template>
