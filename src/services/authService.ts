import type { AuthResponse } from '@/models/AuthResponse'
import { authApiInstance, clearTokens, getTokens, refreshSession, setTokens } from './api.instance'
import { BaseService } from './baseService'

export class AuthService extends BaseService {
  constructor() {
    super('/api/v1/Auth', authApiInstance)
  }

  async login(username: string, password: string): Promise<AuthResponse> {
    const { data } = await this.api.post<AuthResponse>(`${this.path}/login`, { username, password })
    setTokens(data)
    return data
  }

  refresh(): Promise<AuthResponse> {
    return refreshSession()
  }

  async logout(): Promise<void> {
    const currentTokens = getTokens()
    clearTokens()
    if (currentTokens) {
      await this.api.post(
        `${this.path}/logout`,
        { refreshToken: currentTokens.refreshToken },
        { headers: { Authorization: `Bearer ${currentTokens.accessToken}` } },
      )
    }
  }
}

export const authService = new AuthService()
