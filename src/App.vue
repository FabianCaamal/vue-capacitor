<script setup lang="ts">
import { kApp } from 'konsta/vue'

import { useTheme } from '@/composables/useTheme'
import { usePageTransition } from '@/composables/usePageTransition'
import GlobalLoader from '@/components/layouts/GlobalLoader.vue'

const { isDark } = useTheme()
const { transitionName } = usePageTransition()
</script>

<template>
  <kApp theme="ios" :dark="isDark" safe-areas class="overflow-x-clip">
    <RouterView v-slot="{ Component }">
      <Transition :name="transitionName('back')" mode="out-in">
        <component :is="Component" />
      </Transition>
    </RouterView>

    <GlobalLoader />
  </kApp>
</template>
