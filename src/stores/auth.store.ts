import { defineStore } from 'pinia'
import { usePreferencesStore } from './preferences.store'
import { authService } from '@/services/authService'
import { loadSessionData, resetSessionData } from '@/stores/session'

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
    async login(username: string, password: string) {
      const response = await authService.login(username, password)
      this.username = response.username
      this.isAuthenticated = true

      const preferencesStore = usePreferencesStore()
      preferencesStore.setBiometricEnabled(true)

      void loadSessionData(true)
    },
    logout() {
      this.isAuthenticated = false
      this.username = ''

      const preferencesStore = usePreferencesStore()
      preferencesStore.setBiometricEnabled(false)

      resetSessionData()
    },
  },
})
