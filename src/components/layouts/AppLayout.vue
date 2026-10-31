<script setup lang="ts">
import { computed, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { kPage, kNavbar } from 'konsta/vue'
import { House, CreditCard, FileText, Settings } from 'lucide-vue-next'
import type { AppTab } from '@/models/AppTab.js'
import { usePreferencesStore } from '@/stores/preferences.store'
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
const preferencesStore = usePreferencesStore()

const tabSelected = computed(() => appTabs.find((t) => t.name === route.name))

onMounted(() => {
  setTimeout(() => preferencesStore.setPageTransition('slide'), 1_000)
})
onUnmounted(() => {
  preferencesStore.setPageTransition('zoom')
})
</script>

<template>
  <kPage
    @touchstart.passive="onTouchStart"
    @touchend.passive="onTouchEnd"
    @touchcancel.passive="onTouchCancel"
  >
    <kNavbar v-if="!tabSelected?.hideHeader" :title="tabSelected?.label" />

    <AppTabbar :tabs="appTabs" />

    <div class="relative mb-safe-23! overflow-x-clip">
      <RouterView v-slot="{ Component }">
        <Transition
          :name="tabTransitionName"
          :leave-active-class="`${tabTransitionName}-leave-active pt-leave-absolute`"
        >
          <component :is="Component" :key="route.name" />
        </Transition>
      </RouterView>
    </div>
  </kPage>
</template>
