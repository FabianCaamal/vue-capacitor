<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { Motion } from 'motion-v'
import { kGlass, kList, kListItem, kPopover } from 'konsta/vue'
import { ChevronDownIcon } from 'lucide-vue-next'
import { useContractStore } from '@/stores/contract.store'
import { navbarActions } from '@/utils/navbarActions'
import ContractCard from '@/components/modules/home/ContractCard.vue'
import HomeSkeletonLoader from '@/components/modules/home/HomeSkeletonLoader.vue'
import { awaitFunction } from '@/helpers/awaitFunction'

const contractStore = useContractStore()
const { isLoading, contract, carImage, customerName, currentFolio, contractFolioList } =
  storeToRefs(contractStore)

const imageLoaded = ref(true)
const imageError = ref(false)
const showPopover = ref(false)
const popoverTarget = ref<HTMLElement>()

function openPopover(targetRef: HTMLElement) {
  popoverTarget.value = targetRef
  showPopover.value = true
}
async function selectContract(folio: string) {
  showPopover.value = false

  if (folio === currentFolio.value) return
  isLoading.value = true

  contractStore.selectFolio(folio)
  await awaitFunction(150)
  isLoading.value = false
}

onMounted(() => {
  contractStore.load()
})
</script>

<template>
  <div class="flex min-h-dvh flex-col bg-surface">
    <section
      class="home-hero relative min-h-75 px-6 pt-[calc(env(safe-area-inset-top)+48px)] text-on-brand"
    >
      <div class="relative mx-auto w-full max-w-3xl">
        <h1 class="m-0 text-3xl leading-[1.2] font-bold">Hola {{ customerName }} 👋</h1>
        <p class="mt-3 text-lg leading-6 opacity-90">
          Aquí está la información<br />
          de tu contrato.
        </p>

        <template v-if="contractFolioList && contractFolioList.length > 1">
          <div class="absolute right-0 top-0">
            <kGlass
              class="px-4 py-2 rounded-full flex gap-1 items-center text-fg"
              @click="openPopover($event.currentTarget)"
            >
              <span>{{ currentFolio }}</span>
              <ChevronDownIcon :size="16" class="ml-2" />
            </kGlass>
          </div>
        </template>
      </div>

      <div class="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-40 max-w-3xl">
        <div
          v-if="isLoading || (carImage && !imageLoaded && !imageError)"
          role="status"
          class="skeleton absolute right-2 bottom-0 z-10 h-28 w-[70%] max-w-85 rounded-2xl"
        >
          <span class="sr-only">Cargando imagen del vehículo</span>
        </div>
        <div v-if="carImage" class="absolute right-2 -bottom-14 z-10 w-[70%] max-w-85">
          <div class="w-full h-full relative">
            <img
              v-show="!isLoading && imageLoaded && !imageError"
              :key="carImage"
              alt="Vehículo del contrato"
              :src="carImage"
              @load="imageLoaded = true"
              @error="imageError = true"
            />

            <span class="absolute right-19 top-5 z-50 text-sm font-semibold text-white/60">
              {{ contract?.vehiculo.nombreVehiculo }}
            </span>
          </div>
        </div>
        <p
          v-if="!isLoading && (imageError || (contractStore.isLoaded && !carImage))"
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
          v-if="contract"
          :initial="{ opacity: 0, y: 16 }"
          :animate="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.4, delay: 0 }"
        >
          <ContractCard :contract="contract" />
        </Motion>

        <section class="mt-5 grid grid-cols-4 gap-1.5 sm:gap-3">
          <template v-for="(action, index) in navbarActions" :key="index">
            <Motion
              :initial="{ opacity: 0, y: 16 }"
              :animate="{ opacity: 1, y: 0 }"
              :transition="{ duration: 0.4, delay: 0.1 + index * 0.08 }"
            >
              <div
                class="flex h-full min-h-30 flex-col items-center justify-center gap-3 rounded-2xl border border-line-soft px-1 py-4"
                @click="action.routeName && $router.push({ name: action.routeName })"
              >
                <component :is="action.icon" :size="32" class="text-accent" />
                <span class="text-center text-xs leading-4 font-semibold">{{ action.label }}</span>
              </div>
            </Motion>
          </template>
        </section>
      </template>
    </section>

    <kPopover
      :opened="showPopover"
      :target="popoverTarget"
      @backdropclick="() => (showPopover = false)"
    >
      <kList nested>
        <template v-for="(action, index) in contractFolioList" :key="index">
          <kListItem :title="`Folio: ${action.folio}`" @click="selectContract(action.folio)" />
        </template>
      </kList>
    </kPopover>
  </div>
</template>

<style scoped>
.home-hero {
  background:
    radial-gradient(ellipse at 70% 100%, rgb(0 167 215 / 65%), transparent 60%),
    var(--app-hero-gradient);
}
</style>
