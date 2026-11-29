<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { Motion } from 'motion-v'
import { kBlock, kBlockTitle, kButton, kCard, kList, kListItem } from 'konsta/vue'
import { CheckIcon, FileText } from 'lucide-vue-next'
import { routesNames } from '@/router/routesNames'
import { useAccountStatementStore } from '@/stores/accountStatement.store'
import AccountSkeletonLoader from '@/components/modules/accountStatus/AccountSkeletonLoader.vue'

const router = useRouter()
const accountStore = useAccountStatementStore()

const progressPercent = computed(() => Math.round((accountStore.summary?.progress ?? 0) * 100))

const clickAccountStatement = () => {
  router.push({ name: routesNames.accountStatementDocument })
}

onMounted(() => {
  accountStore.load().catch(() => {})
})
</script>

<template>
  <div class="mx-auto w-full max-w-3xl pt-4">
    <template v-if="accountStore.isLoading">
      <AccountSkeletonLoader />
    </template>

    <template v-else>
      <Motion
        :initial="{ opacity: 0, y: 16 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ duration: 0.4, delay: 0 }"
      >
        <kCard>
          <div class="space-y-5">
            <div>
              <p class="text-xs font-semibold tracking-[0.14em] uppercase">Saldo actual</p>

              <div class="mt-2 flex items-end gap-2 text-primary">
                <span class="text-3xl leading-none font-extrabold sm:text-4xl">
                  {{ accountStore.summary.currentBalance }}
                </span>
                <span class="pb-1 text-xl leading-none font-extrabold">
                  {{ accountStore.summary.currency }}
                </span>
              </div>

              <p class="mt-3 text-lg leading-6 font-medium">Progreso de tu financiamiento</p>
            </div>

            <div class="flex items-center gap-3">
              <div class="h-5 flex-1 overflow-hidden rounded-full bg-[#d8e7ff]">
                <div
                  class="h-full rounded-full bg-primary"
                  :style="{ width: `${progressPercent}%` }"
                />
              </div>
              <span class="min-w-12 text-right text-lg font-extrabold text-primary">
                {{ progressPercent }}%
              </span>
            </div>

            <div class="h-px relative hairline-b" />

            <div class="grid grid-cols-2 gap-4">
              <div class="pr-4 relative hairline-r">
                <p class="text-base font-medium">Total pagado</p>
                <p class="mt-1 text-2xl leading-none font-extrabold text-primary sm:text-3xl">
                  {{ accountStore.summary.paidTotal }}
                </p>
              </div>

              <div class="pl-4">
                <p class="text-base font-medium">Total del plan</p>
                <p class="mt-1 text-2xl leading-none font-extrabold text-primary sm:text-3xl">
                  {{ accountStore.summary.planTotal }}
                </p>
              </div>
            </div>
          </div>
        </kCard>
      </Motion>

      <Motion
        :initial="{ opacity: 0, y: 16 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ duration: 0.4, delay: 0.1 }"
      >
        <kBlockTitle>Movimientos</kBlockTitle>

        <kList strong inset>
          <kListItem
            v-for="payment in accountStore.movements"
            :key="payment.id"
            :title="payment.title"
          >
            <template #media>
              <div class="flex items-center justify-center w-7 h-7 bg-check-soft rounded-full">
                <CheckIcon class="w-4 h-4 text-white" />
              </div>
            </template>

            <template #after>
              <div class="text-green-600 font-bold">
                <span>{{ payment.amount }}</span>
              </div>
            </template>

            <template #footer>
              <div class="flex justify-between">
                <span>{{ payment.date }}</span>
                <span>{{ payment.balance }}</span>
              </div>
            </template>
          </kListItem>
        </kList>
      </Motion>

      <Motion
        :initial="{ opacity: 0, y: 16 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ duration: 0.4, delay: 0.2 }"
      >
        <kBlock class="flex gap-2">
          <kButton class="rounded-lg" large @click="clickAccountStatement">
            <FileText class="h-5 w-5 mr-3" />
            <span>Ver estado de cuenta</span>
          </kButton>
        </kBlock>
      </Motion>
    </template>
  </div>
</template>
