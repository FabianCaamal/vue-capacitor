import { computed, ref } from 'vue'

// Estado compartido a nivel de módulo; contador para soportar cargas concurrentes
const pending = ref(0)

export function usePageLoading() {
  const isLoading = computed(() => pending.value > 0)

  function show() {
    pending.value++
  }

  function hide() {
    pending.value = Math.max(0, pending.value - 1)
  }

  async function withLoading<T>(fn: () => Promise<T>): Promise<T> {
    show()
    try {
      return await fn()
    } finally {
      hide()
    }
  }

  return { isLoading, show, hide, withLoading }
}
