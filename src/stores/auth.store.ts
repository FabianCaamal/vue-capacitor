import { defineStore } from 'pinia'
import { authService } from '@/services/authService'
import { clearTokens } from '@/services/api.instance'
import { loadSessionData, resetSessionData } from '@/stores/session'
import type { LoginPayload } from '@/models/AuthResponse'

interface AuthState {
  isAuthenticated: boolean
  username: string
}

export const useAuthStore = defineStore('auth', {
  state: (): AuthState => ({
    isAuthenticated: false,
    username: '',
  }),
  // Solo se guarda el nombre de usuario; la sesión se revalida al reiniciar la app
  persist: { pick: ['username'] },
  actions: {
    async login(data: LoginPayload) {
      const { username, password, captcha } = data
      await authService.login({ username, password, captcha })

      this.username = username
      this.isAuthenticated = true

      void loadSessionData(true)
    },
    expireSession() {
      clearTokens()
      this.isAuthenticated = false
      resetSessionData()
    },
    async logout() {
      const request = authService.logout()
      this.isAuthenticated = false
      resetSessionData()
      await request
    },
  },
})
