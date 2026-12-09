import type { AuthResponse } from '@/models/AuthResponse'
import { authApiInstance, clearTokens, getTokens, refreshSession, setTokens } from './api.instance'
import { BaseService } from './baseService'

export class AuthService extends BaseService<AuthResponse> {
  protected module = 'Auth'
  protected override api = authApiInstance

  async login(username: string, password: string): Promise<AuthResponse> {
    const data = await this.makeRequest<AuthResponse>({
      method: 'POST',
      url: '/login',
      data: { username, password },
    })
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
      await this.makeRequest<void>({
        method: 'POST',
        url: '/logout',
        data: { refreshToken: currentTokens.refreshToken },
        headers: { Authorization: `Bearer ${currentTokens.accessToken}` },
      })
    }
  }
}

export const authService = new AuthService()
