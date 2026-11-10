<script setup lang="ts">
import { onMounted } from 'vue'
import { kCard } from 'konsta/vue'
import { Motion } from 'motion-v'
import { CreditCard, CalendarDays, FileText } from 'lucide-vue-next'

import ContractCard from '@/components/modules/home/ContractCard.vue'
import HomeSkeletonLoader from '@/components/modules/home/HomeSkeletonLoader.vue'
import { useAuthStore } from '@/stores/auth.store'
import { useContractStore } from '@/stores/contract.store'

const contractStore = useContractStore()
const authStore = useAuthStore()

const actions = [
  { label: 'Mis pagos', icon: CreditCard, route: '/payments' },
  { label: 'Calendario', icon: CalendarDays, route: '/calendar' },
  {
    label: 'Estado de cuenta',
    icon: FileText,
    route: '/account-statement',
  },
]

onMounted(() => {
  contractStore.load().catch(() => {})
})
</script>

<template>
  <div>
    <section
      class="relative min-h-[23dvh] bg-hero px-6.25 pt-[calc(env(safe-area-inset-top)+16px)] pb-12 text-on-brand after:pointer-events-none after:absolute after:bottom-0 after:left-0 after:h-18.75 after:w-full after:bg-[linear-gradient(to_bottom,transparent,var(--app-hero-fade))] after:content-['']"
    >
      <div class="mx-auto w-full max-w-3xl">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2.25">
            <div
              class="grid h-8 w-11 place-items-center rounded-full border-2 border-on-brand font-extrabold"
            >
              H
            </div>
            <div class="flex flex-col text-lg leading-5 font-extrabold">
              HYUNDAI
              <span>Contigo</span>
            </div>
          </div>
        </div>

        <div class="mt-5.5">
          <h1 class="m-0 text-3xl leading-[1.2] font-[750]">
            Hola, {{ authStore.username || '...' }}
          </h1>
          <p class="mt-0.5 text-sm leading-4 opacity-90">
            Aquí está la información<br />
            de tu contrato.
          </p>
        </div>
      </div>
    </section>

    <section class="relative -top-8 z-4 mx-auto w-full max-w-3xl px-safe-2 pb-6">
      <template v-if="contractStore.isLoading">
        <HomeSkeletonLoader />
      </template>

      <template v-else>
        <Motion
          :initial="{ opacity: 0, y: 16 }"
          :animate="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.4, delay: 0 }"
        >
          <ContractCard :contract="contractStore.contract" />
        </Motion>

        <section class="mt-3 grid grid-cols-3 gap-1">
          <template v-for="(action, index) in actions" :key="action.route">
            <Motion
              :initial="{ opacity: 0, y: 16 }"
              :animate="{ opacity: 1, y: 0 }"
              :transition="{ duration: 0.4, delay: 0.1 + index * 0.08 }"
            >
              <kCard class="mx-safe-2!">
                <div class="flex flex-col items-center justify-center gap-1">
                  <div
                    class="grid h-10.5 w-10.5 place-items-center rounded-full text-accent bg-accent-soft"
                  >
                    <component :is="action.icon" :size="20" />
                  </div>

                  <span class="text-center text-2xs font-[650]">{{ action.label }}</span>
                </div>
              </kCard>
            </Motion>
          </template>
        </section>
      </template>
    </section>
  </div>
</template>
