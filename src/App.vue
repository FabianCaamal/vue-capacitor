<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { kApp } from 'konsta/vue'

import { useTheme } from '@/composables/useTheme'
import { usePageTransition, type TransitionDirection } from '@/composables/usePageTransition'

const { isDark } = useTheme()
const route = useRoute()
const { transitionName } = usePageTransition()

const direction = ref<TransitionDirection>('forward')

// Al entrar a la sección de auth (logout) la vista entra desde la izquierda; al salir (login), desde la derecha
watch(
  () => route.matched.some((record) => record.meta.isAuthSection),
  (isAuthSection) => {
    direction.value = isAuthSection ? 'back' : 'forward'
  },
  { flush: 'pre' },
)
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
