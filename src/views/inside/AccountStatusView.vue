<script setup lang="ts">
import { computed } from "vue";
import { kBlock, kBlockTitle, kButton, kCard, kList, kListItem } from "konsta/vue";
import { CheckIcon, Download } from "lucide-vue-next";

type MovementType = "payment";

interface Movement {
  id: number;
  type: MovementType;
  title: string;
  date: string;
  amount: string;
  balance: string;
}

const summary = {
  currentBalance: "$ 185,320",
  currency: "MXN",
  progress: 0.63,
  paidTotal: "$ 314,680",
  planTotal: "$ 500,000",
};

const movements: Movement[] = [
  {
    id: 1,
    type: "payment",
    title: "Pago mensualidad",
    date: "15 Oct 2026",
    amount: "- $ 5,200.00",
    balance: "Saldo $ 185,320.00",
  },
  {
    id: 2,
    type: "payment",
    title: "Pago mensualidad",
    date: "15 Sep 2026",
    amount: "- $ 5,200.00",
    balance: "Saldo $ 190,520.00",
  },
  {
    id: 3,
    type: "payment",
    title: "Pago mensualidad",
    date: "15 Ago 2026",
    amount: "- $ 5,200.00",
    balance: "Saldo $ 195,720.00",
  },
];

const progressPercent = computed(() => Math.round(summary.progress * 100));
</script>

<template>
  <div class="mx-auto w-full max-w-3xl">
    <kCard>
      <div class="space-y-5">
        <div>
          <p class="text-[13px] font-semibold tracking-[0.14em] uppercase">Saldo actual</p>

          <div class="mt-2 flex items-end gap-2 text-primary">
            <span class="text-[30px] leading-none font-extrabold sm:text-[34px]y">
              {{ summary.currentBalance }}
            </span>
            <span class="pb-1 text-xl leading-none font-extrabold">{{ summary.currency }}</span>
          </div>

          <p class="mt-3 text-[17px] leading-6 font-medium">Progreso de tu financiamiento</p>
        </div>

        <div class="flex items-center gap-3">
          <div class="h-5 flex-1 overflow-hidden rounded-full bg-[#d8e7ff]">
            <div
              class="h-full rounded-full bg-blue-500"
              :style="{ width: `${progressPercent}%` }"
            />
          </div>
          <span class="min-w-12 text-right text-[18px] font-extrabold text-primary">
            {{ progressPercent }}%
          </span>
        </div>

        <div class="h-px relative hairline-b" />

        <div class="grid grid-cols-2 gap-4">
          <div class="pr-4 relative hairline-r">
            <p class="text-[15px] font-medium">Total pagado</p>
            <p class="mt-1 text-[28px] leading-none font-extrabold text-primary sm:text-[30px]">
              {{ summary.paidTotal }}
            </p>
          </div>

          <div class="pl-4">
            <p class="text-[15px] font-medium">Total del plan</p>
            <p class="mt-1 text-[28px] leading-none font-extrabold text-primary sm:text-[30px]">
              {{ summary.planTotal }}
            </p>
          </div>
        </div>
      </div>
    </kCard>

    <kBlockTitle>Movimientos</kBlockTitle>

    <kList strong inset>
      <kListItem
        v-for="payment in movements"
        :key="payment.id"
        :title="payment.title"
        :footer="payment.date"
        :after="payment.amount"
      >
        <template #media>
          <div class="flex items-center justify-center w-7 h-7 bg-check-soft rounded-full">
            <CheckIcon class="w-4 h-4 text-check" />
          </div>
        </template>
      </kListItem>
    </kList>

    <kBlock>
      <kButton large rounded>
        <Download class="h-5 w-5 mr-3" />
        <span>Descargar estado de cuenta</span>
      </kButton>
    </kBlock>
  </div>
</template>
