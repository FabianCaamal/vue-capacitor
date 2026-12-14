import type {
  AuthResponse,
  RegisterValidateResponse,
  RegisterVerifyResponse,
  RegisterVerifyPayload,
  RegisterValidatePayload,
  RegisterPayload,
  PasswordVerifyPayload,
  PasswordResetPayload,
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
import type { ApiResponse } from '@/models/ApiResponse'
import { validInput } from '@/helpers/validInput'

class AuthService extends BaseService<AuthResponse> {
  protected module = 'Auth'
  protected override api = authApiInstance

  // Authentication related methods
  async login(username: string, password: string): Promise<AuthResponse> {
    const isEmail = validInput.isValidEmail(username)

    const data = await this.makeRequest<AuthResponse>({
      method: 'POST',
      url: '/login',
      data: {
        username: isEmail ? '' : username,
        email: isEmail ? username : '',
        password,
      },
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

  // Registration related methods
  registerValidate(data: RegisterValidatePayload): Promise<ApiResponse<RegisterValidateResponse>> {
    return this.makeRequest<ApiResponse<RegisterValidateResponse>>({
      method: 'POST',
      url: '/register/validate',
      data,
    })
  }
  registerVerify(data: RegisterVerifyPayload): Promise<ApiResponse<RegisterVerifyResponse>> {
    return this.makeRequest<ApiResponse<RegisterVerifyResponse>>({
      method: 'POST',
      url: '/register/verify',
      data,
    })
  }
  register(data: RegisterPayload): Promise<ApiResponse<null>> {
    return this.makeRequest<ApiResponse<null>>({
      method: 'POST',
      url: '/register',
      data,
    })
  }

  // Password reset related methods
  passwordForget(user: string): Promise<ApiResponse<null>> {
    const isEmail = validInput.isValidEmail(user)

    const email = isEmail ? user : ''
    const username = isEmail ? '' : user

    return this.makeRequest<ApiResponse<null>>({
      method: 'POST',
      url: '/password/forget',
      data: { email, username },
    })
  }
  passwordVerify(data: PasswordVerifyPayload): Promise<ApiResponse<null>> {
    return this.makeRequest<ApiResponse<null>>({
      method: 'POST',
      url: '/password/verify',
      data,
    })
  }
  passwordReset(data: PasswordResetPayload): Promise<ApiResponse<null>> {
    return this.makeRequest<ApiResponse<null>>({
      method: 'POST',
      url: '/password/reset',
      data,
    })
  }

  async me(): Promise<UserResponse> {
    const { data } = await apiInstance.get<UserResponse>('/Auth/me')
    return data
  }
}

export const authService = new AuthService()
