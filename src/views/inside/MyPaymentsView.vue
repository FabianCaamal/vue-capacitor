<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import {
  kBlock,
  kBlockTitle,
  kCard,
  kList,
  kListItem,
  kProgressbar,
  kSegmented,
  kSegmentedButton,
} from 'konsta/vue'
import { CheckIcon } from 'lucide-vue-next'
import { usePaymentsStore } from '@/stores/payments.store'
import PaymentsSkeletonLoader from '@/components/modules/myPayments/PaymentsSkeletonLoader.vue'

const activeSegmented = ref(1)
const paymentsStore = usePaymentsStore()

const progreso = computed(() => {
  const plan = paymentsStore.plan
  return plan && plan.total > 0 ? Math.min(plan.paid / plan.total, 1) : 0
})
const porcentaje = computed(() => Math.round(progreso.value * 100))

onMounted(() => {
  paymentsStore.load().catch(() => {})
})
</script>

<template>
  <div class="mx-auto w-full max-w-3xl">
    <kBlock strong inset class="py-safe-1! px-safe-1!">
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
      <kCard>
        <p class="text-sm">{{ paymentsStore.plan.title }}</p>

        <div class="mt-1 flex items-baseline justify-between">
          <p class="text-2xl font-extrabold">
            {{ paymentsStore.plan.paid }} de {{ paymentsStore.plan.total }} pagos
          </p>
          <span class="text-sm font-semibold text-primary">{{ porcentaje }}%</span>
        </div>

        <kProgressbar class="mt-3" :progress="progreso" />
      </kCard>

      <kBlockTitle>{{ paymentsStore.year }}</kBlockTitle>

      <kList strong inset>
        <kListItem
          v-for="payment in paymentsStore.payments"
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
    </template>
  </div>
</template>
