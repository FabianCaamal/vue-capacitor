<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import {
  kBlock,
  kBlockTitle,
  kCard,
  kList,
  kListItem,
  kSegmented,
  kSegmentedButton,
} from 'konsta/vue'
import { CheckIcon } from 'lucide-vue-next'
import { Motion } from 'motion-v'
import { usePaymentsStore } from '@/stores/payments.store'
import PaymentsSkeletonLoader from '@/components/modules/myPayments/PaymentsSkeletonLoader.vue'
import { dateFunctions } from '@/helpers/dateFunctions'
import { formatCurrency } from '@/helpers/formatCurrency'

const activeSegmented = ref(1)
const paymentsStore = usePaymentsStore()

const progreso = computed(() => {
  return paymentsStore.totalPeriodos
})
const porcentaje = computed(() => Math.round((progreso.value / 60) * 100))

onMounted(() => {
  paymentsStore.load()
})
</script>

<template>
  <div class="mx-auto w-full max-w-3xl">
    <kBlock strong inset class="py-1! px-safe-1!">
      <kSegmented rounded>
        <kSegmentedButton :active="activeSegmented === 1" @click="() => (activeSegmented = 1)">
          Realizados
        </kSegmentedButton>
        <kSegmentedButton :active="activeSegmented === 2" @click="() => (activeSegmented = 2)">
          Pendientes
        </kSegmentedButton>
      </kSegmented>
    </kBlock>

    <template v-if="paymentsStore.isLoading">
      <PaymentsSkeletonLoader />
    </template>

    <template v-else>
      <Motion
        :initial="{ opacity: 0, y: 16 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ duration: 0.4, delay: 0 }"
      >
        <kCard>
          <p class="text-sm">Avance de tu plan</p>

          <div class="mt-1 flex items-baseline justify-between">
            <p class="text-2xl font-extrabold">{{ progreso }} de {{ 60 }} pagos</p>
            <span class="text-sm font-semibold text-primary">{{ porcentaje }}%</span>
          </div>

          <div class="mt-2 h-2.5 overflow-hidden rounded-full bg-gray-200">
            <div
              class="h-full rounded-full bg-primary transition-[width] duration-700 ease-out"
              :style="{ width: `${porcentaje}%` }"
            />
          </div>
        </kCard>
      </Motion>

      <Motion
        :initial="{ opacity: 0, y: 16 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ duration: 0.4, delay: 0.1 }"
      >
        <kBlockTitle>{{ 2026 }}</kBlockTitle>

        <kList strong inset>
          <kListItem
            v-for="(payment, index) in paymentsStore.paymentRealized"
            :key="index"
            :title="`Mensualidad ${payment.numeroPeriodo} de 60`"
            :footer="dateFunctions.getFormat(payment.fechaMovimiento)"
            :after="formatCurrency(payment.pagos)"
          >
            <template #media>
              <div class="flex items-center justify-center w-7 h-7 bg-check-soft rounded-full">
                <CheckIcon class="w-4 h-4 text-white" />
              </div>
            </template>
          </kListItem>
        </kList>
      </Motion>
    </template>
  </div>
</template>
