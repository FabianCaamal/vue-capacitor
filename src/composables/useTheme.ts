import { computed, watchEffect } from 'vue'
import { usePreferencesStore } from '@/stores/preferences.store'

export function useTheme() {
  const preferencesStore = usePreferencesStore()

  if ((preferencesStore.theme as string) !== 'dark') {
    preferencesStore.theme = 'light'
  }

  const isDark = computed(() => preferencesStore.theme === 'dark')

  // Tailwind/Konsta usan la clase `dark` en <html> para las variantes dark:
  watchEffect(() => {
    document.documentElement.classList.toggle('dark', isDark.value)
    document.documentElement.style.colorScheme = isDark.value ? 'dark' : 'light'
  })

  return { isDark }
}
