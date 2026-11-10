import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { usePageTransition, type TransitionDirection } from '@/composables/usePageTransition'
import type { AppTab } from '@/models/AppTab'

export function useTabTransition(tabs: AppTab[]) {
  const route = useRoute()
  const { transitionName } = usePageTransition()
  const direction = ref<TransitionDirection>('forward')
  const tabTransitionName = computed(() => transitionName(direction.value, 'slide'))

  // Se ejecuta antes del render para que la dirección esté lista cuando inicie la transición
  watch(
    () => route.name,
    (to, from) => {
      const toIndex = tabs.findIndex((t) => t.name === to)
      const fromIndex = tabs.findIndex((t) => t.name === from)
      if (toIndex === -1 || fromIndex === -1) return
      direction.value = toIndex > fromIndex ? 'forward' : 'back'
    },
    { flush: 'pre' },
  )

  return { tabTransitionName }
}
