<script setup lang="ts">
import { computed, onMounted } from 'vue'
import {
  kBlock,
  kBlockTitle,
  kCard,
  kList,
  kListItem,
  kSegmented,
  kSegmentedButton,
} from 'konsta/vue'
import { storeToRefs } from 'pinia'
import { CheckIcon } from 'lucide-vue-next'
import { Motion } from 'motion-v'
import { usePaymentsStore } from '@/stores/payments.store'
import { dateFunctions } from '@/helpers/dateFunctions'
import { formatCurrency } from '@/helpers/formatCurrency'
import PaymentsSkeletonLoader from '@/components/modules/myPayments/PaymentsSkeletonLoader.vue'

const paymentsStore = usePaymentsStore()
const { totalPlanes, isLoading, activeTab } = storeToRefs(paymentsStore)

const porcentaje = computed(() => Math.round((totalPlanes.value / 60) * 100))

onMounted(() => {
  paymentsStore.load()
})
</script>

<template>
  <div class="mx-auto w-full max-w-3xl">
    <kBlock strong inset class="py-1! px-safe-1!">
      <kSegmented rounded>
        <kSegmentedButton
          :active="activeTab === 'realizados'"
          @click="paymentsStore.setTab('realizados')"
        >
          Realizados
        </kSegmentedButton>
        <kSegmentedButton
          :active="activeTab === 'pendientes'"
          @click="paymentsStore.setTab('pendientes')"
        >
          Pendientes
        </kSegmentedButton>
      </kSegmented>
    </kBlock>

    <template v-if="isLoading">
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
            <p class="text-2xl font-extrabold">{{ totalPlanes }} de {{ 60 }} pagos</p>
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

      <template v-if="activeTab === 'realizados'">
        <Motion
          :initial="{ opacity: 0, y: 16 }"
          :animate="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.5, delay: 0.1 }"
        >
          <kBlockTitle>Movimientos</kBlockTitle>

          <kList strong inset>
            <kListItem
              v-for="(payment, index) in paymentsStore.realizedItems"
              :key="index"
              :title="`Mensualidad: ${payment.label}`"
              :footer="dateFunctions.getFormat(payment.fecha)"
              :after="formatCurrency(payment.monto)"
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

      <template v-else-if="activeTab === 'pendientes'">
        <Motion
          :initial="{ opacity: 0, y: 16 }"
          :animate="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.5, delay: 0.1 }"
        >
          <kBlockTitle>Movimientos Pendientes</kBlockTitle>

          <kList strong inset>
            <kListItem
              v-for="(payment, index) in paymentsStore.pendingItems"
              :key="index"
              :title="`Mensualidad: ${payment.label}`"
              :footer="dateFunctions.getFormat(payment.fecha)"
              :after="formatCurrency(payment.monto)"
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
    </template>
  </div>
</template>
