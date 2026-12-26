<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { Motion } from 'motion-v'
import { kGlass, kList, kListItem, kPopover } from 'konsta/vue'
import { ChevronDownIcon } from 'lucide-vue-next'
import { useContractStore } from '@/stores/contract.store'
import { navbarActions } from '@/utils/navbarActions'
import ContractCard from '@/components/modules/home/ContractCard.vue'
import HomeSkeletonLoader from '@/components/modules/home/HomeSkeletonLoader.vue'
import { awaitFunction } from '@/helpers/awaitFunction'
import AdsCardSlider from '@/components/modules/home/AdsCardSlider.vue'
import { proximosEventosService } from '@/services/proximosEventosService'

const contractStore = useContractStore()
const { isLoading, isLoaded, contract, carImage, customerName, currentFolio, contractFolioList } =
  storeToRefs(contractStore)

const imageError = ref(false)
const imageLoaded = ref(false)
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

watch(
  carImage,
  () => {
    imageError.value = false
    imageLoaded.value = false
  },
  { flush: 'sync' },
)

onMounted(() => {
  contractStore.load()
  proximosEventosService.getProximos()
})
</script>

<template>
  <div class="flex min-h-dvh flex-col bg-surface">
    <section class="home-hero relative px-6 pt-[calc(env(safe-area-inset-top)+48px)] text-on-brand">
      <div class="mx-auto w-full max-w-3xl">
        <div v-if="isLoading" class="flex flex-col gap-3" aria-hidden="true">
          <div class="skeleton h-9 w-3/4 max-w-64"></div>
          <div class="skeleton h-5 w-48 max-w-full"></div>
          <div class="skeleton h-5 w-36"></div>
        </div>
        <div v-else class="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
          <div class="min-w-0 flex-1 basis-48">
            <h1 class="m-0 text-3xl leading-[1.2] font-bold break-words">
              Hola {{ customerName }} 👋
            </h1>
            <p class="mt-3 text-lg leading-6 opacity-90">
              Aquí está la información<br />
              de tu contrato.
            </p>
          </div>
          <div v-if="contractFolioList.length > 1" class="shrink-0">
            <kGlass
              class="px-4 py-2 rounded-full flex gap-1 items-center text-fg"
              @click="openPopover($event.currentTarget)"
            >
              <span>{{ currentFolio }}</span>
              <ChevronDownIcon :size="16" class="ml-2" />
            </kGlass>
          </div>
        </div>

        <div class="pointer-events-none mt-2 ml-auto flex w-72 max-w-full flex-col items-center">
          <div v-if="isLoading" class="skeleton h-4 w-44 max-w-full" aria-hidden="true"></div>
          <p v-else class="m-0 text-center text-sm font-semibold text-on-brand/70">
            {{ contract?.vehiculo.nombreVehiculo }}
          </p>
          <div class="relative z-10 flex h-40 w-full translate-y-8 items-center justify-center">
            <div
              v-if="isLoading || (carImage && !imageLoaded && !imageError)"
              class="skeleton h-32 w-64 max-w-full rounded-2xl"
              :role="isLoading ? undefined : 'status'"
              :aria-label="isLoading ? undefined : 'Cargando imagen del vehículo'"
              :aria-hidden="isLoading ? 'true' : undefined"
            ></div>
            <img
              v-if="!isLoading && carImage"
              v-show="imageLoaded && !imageError"
              :key="carImage"
              alt="Vehículo del contrato"
              :src="carImage"
              class="absolute inset-0 h-full w-full object-contain"
              @load="imageLoaded = true"
              @error="imageError = true"
            />
            <p
              v-if="!isLoading && (imageError || (isLoaded && !carImage))"
              role="alert"
              class="rounded-lg bg-surface px-3 py-2 text-center text-sm text-fg"
            >
              No se pudo cargar la imagen del vehículo.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section
      class="relative mx-auto -mt-5 w-full max-w-3xl flex-1 rounded-t-[28px] bg-surface px-5 pt-10 pb-safe-23 text-fg"
    >
      <template v-if="isLoading">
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

        <section class="my-5 grid grid-cols-4 gap-1.5 sm:gap-3">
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

        <AdsCardSlider />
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
