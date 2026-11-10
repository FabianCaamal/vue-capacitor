import { storeToRefs } from 'pinia'

import { usePreferencesStore, type PageTransition } from '@/stores/preferences.store'

export type TransitionDirection = 'forward' | 'back'

export const pageTransitionOptions: { value: PageTransition; label: string }[] = [
  { value: 'slide', label: 'Deslizar' },
  { value: 'fade', label: 'Desvanecer' },
  { value: 'zoom', label: 'Zoom' },
]

export function usePageTransition() {
  const preferencesStore = usePreferencesStore()
  const { pageTransition } = storeToRefs(preferencesStore)

  // Los estilos de cada nombre viven en assets/styles/transitions.css
  const transitionName = (
    direction: TransitionDirection,
    transition: PageTransition = pageTransition.value,
  ) => `pt-${transition}-${direction}`

  return { pageTransition, transitionName }
}
