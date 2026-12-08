import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import router from '../index'
import { routesNames } from '../routesNames'
import { useAuthStore } from '@/stores/auth.store'
import { usePreferencesStore } from '@/stores/preferences.store'

vi.mock('@/views', () => ({
  LoginView: { template: '<div />' },
  LoginBiometricView: { template: '<div />' },
  LoginPasswordView: { template: '<div />' },
  RegisterView: { template: '<div />' },
  HomeView: { template: '<div />' },
  MyPaymentsView: { template: '<div />' },
  AccountStatusView: { template: '<div />' },
  AccountStatementDocumentView: { template: '<div />' },
  SettingsView: { template: '<div />' },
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
})
