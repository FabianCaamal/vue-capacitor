<script setup lang="ts">
import { computed, onMounted, toRaw } from 'vue'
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
import { usePaymentsStore, type PaymentDetailItem } from '@/stores/payments.store'
import { dateFunctions } from '@/helpers/dateFunctions'
import { formatCurrency } from '@/helpers/formatCurrency'
import PaymentsSkeletonLoader from '@/components/modules/myPayments/PaymentsSkeletonLoader.vue'

const TOTAL_PAGOS = 60
const paymentsStore = usePaymentsStore()
const {
  totalPlanesPagados: totalPlanes,
  isLoading,
  activeTab,
  paymentRealized,
} = storeToRefs(paymentsStore)

const porcentaje = computed(() => Math.round((totalPlanes.value / TOTAL_PAGOS) * 100))

const realizedFilteredByGroup = computed(() => {
  const groups: Record<string, typeof paymentRealized.value> = {}

  paymentRealized.value.forEach((payment) => {
    const key = `Mensualidad ${payment.numeroPeriodo} de ${TOTAL_PAGOS}`
    if (!groups[key]) groups[key] = []
    groups[key].push(toRaw(payment))
  })

  return groups
})
const latestMonthlyPayments = computed<PaymentDetailItem[]>(() => {
  return Object.entries(realizedFilteredByGroup.value)
    .map(([, movements]) => {
      const mensualidad = movements.find((m) => {
        if (m.conceptoMovimiento === 'Referenciado' || m.conceptoMovimiento === 'Domiciliado') {
          return true
        }

        return true
      })
      if (!mensualidad) return null

      const isMensualidad = mensualidad.conceptoMovimiento === 'Mensualidad'

      return {
        label: `Mensualidad ${mensualidad.numeroPeriodo} de ${TOTAL_PAGOS}`,
        fecha: mensualidad.fechaMovimiento,
        monto: isMensualidad ? mensualidad.cargosCuota : mensualidad.pagos,
        classTxt: isMensualidad ? 'text-red-600' : 'text-green-600',
      }
    })
    .filter((item): item is PaymentDetailItem => item !== null)
    .sort((a, b) => b.fecha.localeCompare(a.fecha))
})

onMounted(async () => {
  await paymentsStore.load()

  console.log(realizedFilteredByGroup.value)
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
            <p class="text-2xl font-extrabold">{{ totalPlanes }} de {{ TOTAL_PAGOS }} pagos</p>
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
          <kBlockTitle>Pagos realizados</kBlockTitle>

          <kList strong inset>
            <kListItem
              v-for="(payment, index) in latestMonthlyPayments"
              :key="index"
              :title="payment.label"
              :footer="dateFunctions.getFormat(payment.fecha)"
            >
              <template #after>
                <span :class="`font-semibold ${payment.classTxt}`">
                  {{ formatCurrency(payment.monto) }}
                </span>
              </template>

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
          <kBlockTitle>Movimientos pendientes</kBlockTitle>

          <kList strong inset>
            <kListItem
              v-for="(payment, index) in paymentsStore.pendingItems"
              :key="index"
              :title="payment.label"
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
