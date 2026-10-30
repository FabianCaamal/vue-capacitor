<script setup lang="ts">
import { computed, reactive, ref } from "vue";
import {
  kBlock,
  kBlockTitle,
  kCard,
  kList,
  kListItem,
  kProgressbar,
  kSegmented,
  kSegmentedButton,
} from "konsta/vue";
import { CheckIcon } from "lucide-vue-next";

const activeSegmented = ref(1);
const props = reactive({
  total: 48,
  pagados: 12,
  titulo: "Avance de tu plan",
});
const payments = [
  { id: 1, title: "Mensualidad 12 de 28", date: "15 Oct 2026", amount: "$8,500.00" },
  { id: 2, title: "Mensualidad 13 de 28", date: "05 Nov 2026", amount: "$599.00" },
  { id: 3, title: "Mensualidad 14 de 28", date: "10 Nov 2026", amount: "$430.50" },
  { id: 4, title: "Mensualidad 15 de 28", date: "15 Nov 2026", amount: "$500.00" },
  { id: 5, title: "Mensualidad 16 de 28", date: "20 Nov 2026", amount: "$600.00" },
  { id: 6, title: "Mensualidad 17 de 28", date: "25 Nov 2026", amount: "$700.00" },
  { id: 7, title: "Mensualidad 18 de 28", date: "30 Nov 2026", amount: "$800.00" },
  { id: 8, title: "Mensualidad 19 de 28", date: "05 Dec 2026", amount: "$900.00" },
  { id: 9, title: "Mensualidad 20 de 28", date: "10 Dec 2026", amount: "$1,000.00" },
  { id: 10, title: "Mensualidad 21 de 28", date: "15 Dec 2026", amount: "$1,100.00" },
  { id: 11, title: "Mensualidad 22 de 28", date: "20 Dec 2026", amount: "$1,200.00" },
  { id: 12, title: "Mensualidad 23 de 28", date: "25 Dec 2026", amount: "$1,300.00" },
  { id: 13, title: "Mensualidad 24 de 28", date: "30 Dec 2026", amount: "$1,400.00" },
  { id: 14, title: "Mensualidad 25 de 28", date: "05 Jan 2027", amount: "$1,500.00" },
  { id: 15, title: "Mensualidad 26 de 28", date: "10 Jan 2027", amount: "$1,600.00" },
  { id: 16, title: "Mensualidad 27 de 28", date: "15 Jan 2027", amount: "$1,700.00" },
  { id: 17, title: "Mensualidad 28 de 28", date: "20 Jan 2027", amount: "$1,800.00" },
];

const progreso = computed(() => (props.total > 0 ? Math.min(props.pagados / props.total, 1) : 0));
const porcentaje = computed(() => Math.round(progreso.value * 100));
</script>

<template>
  <div>
    <kBlock strong inset class="py-safe-1! px-safe-1!">
      <kSegmented rounded>
        <kSegmentedButton :active="activeSegmented === 1" @click="() => (activeSegmented = 1)">
          Button
        </kSegmentedButton>
        <kSegmentedButton :active="activeSegmented === 2" @click="() => (activeSegmented = 2)">
          Button
        </kSegmentedButton>
      </kSegmented>
    </kBlock>

    <kCard>
      <p class="text-sm">{{ props.titulo }}</p>

      <div class="mt-1 flex items-baseline justify-between">
        <p class="text-2xl font-extrabold">{{ props.pagados }} de {{ props.total }} pagos</p>
        <span class="text-sm font-semibold text-primary">{{ porcentaje }}%</span>
      </div>

      <kProgressbar class="mt-3" :progress="progreso" />
    </kCard>

    <kBlockTitle>2026</kBlockTitle>

    <kList strong inset>
      <kListItem
        v-for="payment in payments"
        :key="payment.id"
        :title="payment.title"
        :footer="payment.date"
        :after="payment.amount"
      >
        <template #media>
          <div
            class="flex items-center justify-center w-7 h-7 bg-green-200 text-white rounded-full"
          >
            <CheckIcon class="w-4 h-4 text-green-600" />
          </div>
        </template>
      </kListItem>
    </kList>
  </div>
</template>
