<script setup lang="ts">
import { ref } from 'vue'
import { kApp } from 'konsta/vue'

import { useTheme } from '@/composables/useTheme'
import { usePageTransition, type TransitionDirection } from '@/composables/usePageTransition'

const { isDark } = useTheme()
const { transitionName } = usePageTransition()

const direction = ref<TransitionDirection>('forward')
</script>

<template>
  <kApp theme="ios" :dark="isDark" safe-areas class="overflow-x-clip">
    <RouterView v-slot="{ Component }">
      <Transition :name="transitionName(direction)" mode="out-in">
        <component :is="Component" />
      </Transition>
    </RouterView>
  </kApp>
</template>
