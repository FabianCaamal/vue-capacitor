import { createPinia, setActivePinia } from 'pinia'
import { effectScope } from 'vue'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { useTheme } from '../useTheme'
import { usePreferencesStore } from '@/stores/preferences.store'

afterEach(() => {
  vi.restoreAllMocks()
  document.documentElement.className = ''
  document.documentElement.style.colorScheme = ''
})

describe('useTheme', () => {
  it('usa el tema claro por defecto', () => {
    setActivePinia(createPinia())
    const scope = effectScope()

    const { isDark } = scope.run(() => useTheme())!

    expect(isDark.value).toBe(false)
    expect(document.documentElement.classList.contains('dark')).toBe(false)
    scope.stop()
  })

  it('migra una preferencia antigua system al tema claro', () => {
    setActivePinia(createPinia())
    const preferencesStore = usePreferencesStore()
    preferencesStore.$patch({ theme: 'system' as 'light' })

    const scope = effectScope()
    const { isDark } = scope.run(() => useTheme())!

    expect(preferencesStore.theme).toBe('light')
    expect(isDark.value).toBe(false)
    scope.stop()
  })

  it('usa el tema oscuro cuando esta seleccionado', () => {
    setActivePinia(createPinia())
    const preferencesStore = usePreferencesStore()
    preferencesStore.setTheme('dark')

    const scope = effectScope()
    const { isDark } = scope.run(() => useTheme())!

    expect(isDark.value).toBe(true)
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    scope.stop()
  })
})
