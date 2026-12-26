import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createMemoryHistory, createRouter } from 'vue-router'
import router from '../index'
import { authMiddleware } from '../middleware'
import { routes } from '../routes'
import { routesNames } from '../routesNames'
import { useAuthStore } from '@/stores/auth.store'
import { usePreferencesStore } from '@/stores/preferences.store'

vi.mock('@/components/layouts/AppLayout.vue', () => ({
  default: { template: '<router-view />' },
}))

vi.mock('@/views', () => ({
  LoginView: { template: '<div />' },
  LoginBiometricView: { template: '<div />' },
  LoginPasswordView: { template: '<div />' },
  RegisterView: { template: '<div />' },
  RecoveryPassView: { template: '<div />' },
  HomeView: { template: '<div />' },
  MyPaymentsView: { template: '<div />' },
  AccountStatusView: { template: '<div />' },
  AccountStatementDocumentView: { template: '<div />' },
  SettingsView: { template: '<div />' },
  EventsView: { template: '<div />' },
}))

describe('guardia de autenticación', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('redirige a contraseña al usuario guardado incluso si tenía biometría habilitada', async () => {
    useAuthStore().username = 'usuario'
    usePreferencesStore().biometricEnabled = true
    await router.push({ name: routesNames.home })
    expect(router.currentRoute.value.name).toBe(routesNames.loginPassword)
    await router.push({ name: routesNames.loginBiometric })
    expect(router.currentRoute.value.name).toBe(routesNames.loginPassword)
  })

  it('redirige a login la ruta biométrica cuando no hay usuario guardado', async () => {
    await router.push({ name: routesNames.loginBiometric })
    expect(router.currentRoute.value.name).toBe(routesNames.login)
  })

  it.each(['/auth/registro', '/auth/recovery-pass'])(
    'inicia en login al abrir directamente %s, pero permite navegar allí después',
    async (path) => {
      useAuthStore().username = 'usuario'
      const freshRouter = createRouter({ history: createMemoryHistory(), routes })
      freshRouter.beforeEach(authMiddleware)

      await freshRouter.push(`${path}?origen=prueba#paso`)
      expect(freshRouter.currentRoute.value.fullPath).toBe('/auth/login')

      await freshRouter.push(path)
      expect(freshRouter.currentRoute.value.path).toBe(path)
    },
  )

  it('mantiene la redirección al inicio para un usuario autenticado', async () => {
    useAuthStore().isAuthenticated = true
    const freshRouter = createRouter({ history: createMemoryHistory(), routes })
    freshRouter.beforeEach(authMiddleware)

    await freshRouter.push('/auth/registro')
    expect(freshRouter.currentRoute.value.name).toBe(routesNames.home)
  })
})
