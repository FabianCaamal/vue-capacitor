import { defineStore } from 'pinia'
import { authService } from '@/services/authService'
import { loadSessionData, resetSessionData } from '@/stores/session'

interface AuthState {
  isAuthenticated: boolean
  username: string
  password: string
}

export const useAuthStore = defineStore('auth', {
  state: (): AuthState => ({
    isAuthenticated: false,
    username: '',
    password: '',
  }),
  persist: import.meta.env.VITE_PERSIST === 'true',
  // La contraseña solo vive en memoria: no se escribe en el almacenamiento local
  actions: {
    // Validación temporal: sustituir por la autenticación real cuando exista el backend
    async login(username: string, password: string) {
      const response = await authService.login(username, password)
      this.username = response.username
      this.isAuthenticated = true
      // Sin await: las vistas muestran "Cargando..." mientras llegan los datos
      void loadSessionData(true)
    },
    logout() {
      this.isAuthenticated = false
      this.username = ''
      this.password = ''
      resetSessionData()
    },
  },
})
