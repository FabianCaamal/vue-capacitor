import type {
  AuthResponse,
  RegisterValidateResponse,
  RegisterVerifyResponse,
  RegisterVerifyPayload,
} from '@/models/AuthResponse'
import type { UserResponse } from '@/models/UserResponse'
import {
  authApiInstance,
  apiInstance,
  clearTokens,
  getTokens,
  refreshSession,
  setTokens,
} from './api.instance'
import { BaseService } from './baseService'

class AuthService extends BaseService<AuthResponse> {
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

  registerValidate(): Promise<RegisterValidateResponse> {
    return this.makeRequest<RegisterValidateResponse>({
      method: 'POST',
      url: '/register/validate',
    })
  }

  registerVerify(verifyPayload: RegisterVerifyPayload) {
    return this.makeRequest<RegisterVerifyResponse>({
      method: 'POST',
      url: '/register/verify',
      data: verifyPayload,
    })
  }

  refresh(): Promise<AuthResponse> {
    return refreshSession()
  }

  async me(): Promise<UserResponse> {
    const { data } = await apiInstance.get<UserResponse>('/Auth/me')
    return data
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
