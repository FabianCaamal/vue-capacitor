import type {
  AuthResponse,
  RegisterValidateResponse,
  RegisterVerifyResponse,
  RegisterVerifyPayload,
  RegisterValidatePayload,
  RegisterPayload,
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
import type { BaseApiResponse } from '@/models/BaseApiResponse'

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

  registerValidate(
    data: RegisterValidatePayload,
  ): Promise<BaseApiResponse<RegisterValidateResponse>> {
    return this.makeRequest<BaseApiResponse<RegisterValidateResponse>>({
      method: 'POST',
      url: '/register/validate',
      data,
    })
  }

  registerVerify(data: RegisterVerifyPayload): Promise<BaseApiResponse<RegisterVerifyResponse>> {
    return this.makeRequest<BaseApiResponse<RegisterVerifyResponse>>({
      method: 'POST',
      url: '/register/verify',
      data,
    })
  }

  register(data: RegisterPayload): Promise<BaseApiResponse<null>> {
    return this.makeRequest<BaseApiResponse<null>>({
      method: 'POST',
      url: '/register',
      data,
    })
  }
}

export const authService = new AuthService()
