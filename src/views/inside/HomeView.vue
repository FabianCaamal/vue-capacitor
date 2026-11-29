<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { Motion } from 'motion-v'
import { CreditCard, CalendarDays, FileText, User } from 'lucide-vue-next'
import { useAuthStore } from '@/stores/auth.store'
import { useContractStore } from '@/stores/contract.store'

import ContractCard from '@/components/modules/home/ContractCard.vue'
import HomeSkeletonLoader from '@/components/modules/home/HomeSkeletonLoader.vue'

const contractStore = useContractStore()
const authStore = useAuthStore()
const imageLoaded = ref(false)
const imageError = ref(false)

watch(
  () => contractStore.contract.image,
  () => {
    imageLoaded.value = false
    imageError.value = false
  },
  { flush: 'sync' },
)

const actions = [
  { label: 'Mis pagos', icon: CreditCard },
  { label: 'Calendario', icon: CalendarDays },
  {
    label: 'Estado de cuenta',
    icon: FileText,
  },
  { label: 'Mis datos', icon: User },
]

onMounted(() => {
  contractStore.load().catch(() => {})
})
</script>

<template>
  <div class="flex min-h-dvh flex-col bg-surface">
    <section
      class="home-hero relative min-h-75 px-6 pt-[calc(env(safe-area-inset-top)+48px)] text-on-brand"
    >
      <div class="relative mx-auto w-full max-w-3xl">
        <h1 class="m-0 text-3xl leading-[1.2] font-bold">
          Hola, {{ authStore.username || '...' }} 👋
        </h1>
        <p class="mt-3 text-lg leading-6 opacity-90">
          Aquí está la información<br />
          de tu contrato.
        </p>
      </div>
      <div class="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-40 max-w-3xl">
        <div
          v-if="
            contractStore.isLoading || (contractStore.contract.image && !imageLoaded && !imageError)
          "
          role="status"
          class="skeleton absolute right-2 bottom-0 z-10 h-28 w-[70%] max-w-85 rounded-2xl"
        >
          <span class="sr-only">Cargando imagen del vehículo</span>
        </div>
        <img
          v-if="contractStore.contract.image"
          v-show="!contractStore.isLoading && imageLoaded && !imageError"
          :key="contractStore.contract.image"
          alt="Vehículo del contrato"
          class="absolute right-2 -bottom-14 z-10 w-[70%] max-w-85"
          :src="contractStore.contract.image"
          @load="imageLoaded = true"
          @error="imageError = true"
        />
        <p
          v-if="
            !contractStore.isLoading &&
            (imageError || (contractStore.isLoaded && !contractStore.contract.image))
          "
          role="alert"
          class="absolute right-2 bottom-4 z-10 rounded-lg bg-surface px-3 py-2 text-sm text-fg"
        >
          No se pudo cargar la imagen del vehículo.
        </p>
      </div>
    </section>

    <section
      class="relative mx-auto -mt-5 w-full max-w-3xl flex-1 rounded-t-[28px] bg-surface px-5 pt-20 pb-safe-23 text-fg"
    >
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

        <section class="mt-5 grid grid-cols-4 gap-1.5 sm:gap-3">
          <template v-for="(action, index) in actions" :key="index">
            <Motion
              :initial="{ opacity: 0, y: 16 }"
              :animate="{ opacity: 1, y: 0 }"
              :transition="{ duration: 0.4, delay: 0.1 + index * 0.08 }"
            >
              <div
                class="flex h-full min-h-30 flex-col items-center justify-center gap-3 rounded-2xl border border-line-soft px-1 py-4"
              >
                <component :is="action.icon" :size="32" class="text-accent" />
                <span class="text-center text-xs leading-4 font-semibold">{{ action.label }}</span>
              </div>
            </Motion>
          </template>
        </section>
      </template>
    </section>
  </div>
</template>

<style scoped>
.home-hero {
  background:
    radial-gradient(ellipse at 70% 100%, rgb(0 167 215 / 65%), transparent 60%),
    var(--app-hero-gradient);
}
</style>
