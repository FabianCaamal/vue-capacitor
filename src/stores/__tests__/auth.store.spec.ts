import { createApp } from 'vue'
import { createPinia, setActivePinia } from 'pinia'
import persistedStatePlugin from 'pinia-plugin-persistedstate'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { AxiosAdapter } from 'axios'
import { authApiInstance, clearTokens, getTokens } from '@/services/api.instance'
import { useAuthStore } from '../auth.store'

vi.mock('@/stores/session', () => ({
  loadSessionData: vi.fn<() => Promise<void>>().mockResolvedValue(),
  resetSessionData: vi.fn<() => void>(),
}))

const originalAdapter = authApiInstance.defaults.adapter

function createStore() {
  const pinia = createPinia()
  pinia.use(persistedStatePlugin)
  createApp({}).use(pinia)
  setActivePinia(pinia)
  return useAuthStore()
}

afterEach(() => {
  authApiInstance.defaults.adapter = originalAdapter
  clearTokens()
  localStorage.clear()
})

describe('sesión de autenticación', () => {
  it('conserva únicamente el usuario y exige volver a iniciar sesión al reiniciar', async () => {
    authApiInstance.defaults.adapter = vi.fn<AxiosAdapter>(async (config) => ({
      data: { accessToken: 'access', refreshToken: 'refresh', tokenType: 'Bearer', expiresIn: 60 },
      status: 200,
      statusText: 'OK',
      headers: {},
      config,
    }))
    const store = createStore()
    await store.login({
      username: 'usuario',
      password: 'contraseña',
      captcha: 'captchaToken.value',
    })
    expect(store.isAuthenticated).toBe(true)
    expect(JSON.parse(localStorage.getItem('auth')!)).toEqual({ username: 'usuario' })

    clearTokens()
    const restored = createStore()
    expect(restored.username).toBe('usuario')
    expect(restored.isAuthenticated).toBe(false)
    expect(getTokens()).toBeNull()
  })

  it('cierra la sesión local aunque falle el servidor y conserva el usuario', async () => {
    authApiInstance.defaults.adapter = vi.fn<AxiosAdapter>(async (config) => {
      if (config.url?.endsWith('/login')) {
        return {
          data: {
            accessToken: 'access',
            refreshToken: 'refresh',
            tokenType: 'Bearer',
            expiresIn: 60,
          },
          status: 200,
          statusText: 'OK',
          headers: {},
          config,
        }
      }
      throw new Error('Sin conexión')
    })
    const store = createStore()
    await store.login({
      username: 'usuario',
      password: 'contraseña',
      captcha: 'captchaToken.value',
    })
    await expect(store.logout()).rejects.toThrow('Sin conexión')
    expect(store.isAuthenticated).toBe(false)
    expect(store.username).toBe('usuario')
    expect(getTokens()).toBeNull()
  })
})
