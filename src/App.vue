<script setup lang="ts">
import { kApp } from 'konsta/vue'
import { useTheme } from '@/composables/useTheme'
import { usePageTransition } from '@/composables/usePageTransition'
import GlobalLoader from '@/components/layouts/GlobalLoader.vue'

const IS_DEV = import.meta.env.VITE_PRODUCTION === 'false'

const { isDark } = useTheme()
const { transitionName } = usePageTransition()
</script>

<template>
  <kApp theme="ios" :dark="isDark" safe-areas class="overflow-x-clip relative">
    <div v-if="IS_DEV" class="overview-dev top-safe-0"></div>

    <RouterView v-slot="{ Component }">
      <Transition :name="transitionName('back')" mode="out-in">
        <component :is="Component" />
      </Transition>
    </RouterView>

    <GlobalLoader />
  </kApp>
</template>

<style scoped>
.overview-dev {
  position: absolute;
  height: 0.15rem;
  width: 100%;
  background-color: rgb(118, 55, 118);
  /* top: 0px; */
  z-index: 100;
}
</style>
