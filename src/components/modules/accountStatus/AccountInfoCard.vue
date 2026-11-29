<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { kBadge, kCard } from 'konsta/vue'
import { useAccountStatementStore } from '@/stores/accountStatement.store'

const accountStore = useAccountStatementStore()
const { summary, progressPercent } = storeToRefs(accountStore)

const dataList = [
  { title: 'Contrato', value: '1763265' },
  { title: 'Grupo', value: '166' },
  { title: 'Integrantes', value: '8' },
  { title: 'Status', status: 'Adjudicatario' },
  { title: 'Plan', value: 'Mensual' },
  { title: 'Plazo', value: '12 meses' },
  { title: 'Distribuidor', value: 'LOMAS VERDES' },
]
</script>

<template>
  <kCard>
    <div class="space-y-5">
      <div>
        <p class="text-xs font-semibold tracking-[0.14em] uppercase">Saldo actual</p>

        <div class="mt-2 flex items-end gap-2 text-primary">
          <span class="text-3xl leading-none font-extrabold sm:text-4xl">
            {{ summary.currentBalance }}
          </span>
          <span class="pb-1 text-xl leading-none font-extrabold">
            {{ summary.currency }}
          </span>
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
            {{ summary.paidTotal }}
          </p>
        </div>

        <div class="pl-4">
          <p class="text-base font-medium">Total del plan</p>
          <p class="mt-1 text-2xl leading-none font-extrabold text-primary sm:text-3xl">
            {{ summary.planTotal }}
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
