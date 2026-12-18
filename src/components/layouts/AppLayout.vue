<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { kPage, kNavbar } from 'konsta/vue'
import { House, CreditCard, FileText, Settings } from 'lucide-vue-next'
import type { AppTab } from '@/models/AppTab'
import { useTabTransition } from '@/composables/useTabTransition'
import { useSwipeTabs } from '@/composables/useSwipeTabs'
import { routesNames } from '@/router/routesNames'
import AppTabbar from './AppTabbar.vue'

const appTabs: AppTab[] = [
  { name: routesNames.home, hideHeader: true, label: 'Inicio', icon: House },
  { name: routesNames.myPayments, label: 'Mis pagos', icon: CreditCard },
  { name: routesNames.accountStatus, label: 'Estado', icon: FileText },
  { name: routesNames.settings, label: 'Ajustes', icon: Settings },
]

const route = useRoute()
const { tabTransitionName } = useTabTransition(appTabs)
const { onTouchStart, onTouchEnd, onTouchCancel } = useSwipeTabs(appTabs)

const tabSelected = computed(() => appTabs.find((t) => t.name === route.name))

const pageRef = ref<{ $el: HTMLElement } | null>(null)

// kPage es el contenedor con scroll compartido entre pestañas
watch(
  () => route.name,
  () => {
    if (pageRef.value?.$el) {
      pageRef.value.$el.scrollTop = 0
    }
  },
  { flush: 'sync' },
)
</script>

<template>
  <kPage
    ref="pageRef"
    @touchstart.passive="onTouchStart"
    @touchend.passive="onTouchEnd"
    @touchcancel.passive="onTouchCancel"
  >
    <kNavbar v-if="!tabSelected?.hideHeader" bg-class="bg-brand">
      <template #left>
        <!-- Puedes agregar contenido en el lado izquierdo del navbar si es necesario -->
        sd
      </template>

      <template #title>
        <span class="text-white">{{ tabSelected?.label }}</span>
      </template>
    </kNavbar>

    <div
      class="relative overflow-x-clip"
      :class="{ 'mb-safe-23!': route.name !== routesNames.home }"
    >
      <RouterView v-slot="{ Component }">
        <Transition
          :name="tabTransitionName"
          :leave-active-class="`${tabTransitionName}-leave-active pt-leave-absolute`"
        >
          <component :is="Component" :key="route.name" />
        </Transition>
      </RouterView>
    </div>

    <AppTabbar :tabs="appTabs" />
  </kPage>
</template>
