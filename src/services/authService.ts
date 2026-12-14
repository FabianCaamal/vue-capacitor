import type {
  AuthResponse,
  RegisterValidateResponse,
  RegisterVerifyResponse,
  RegisterVerifyPayload,
  RegisterValidatePayload,
  RegisterPayload,
  PasswordVerifyPayload,
  PasswordResetPayload,
  PasswordForgetResponse,
  PasswordVerifyResponse,
  LoginPayload,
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
import { validInput } from '@/helpers/validInput'
import type { ApiPromise } from '@/models/ApiResponse'

function isAuthResponse(value: unknown): value is AuthResponse {
  if (typeof value !== 'object' || value === null) return false
  const candidate = value as Partial<AuthResponse>
  return (
    typeof candidate.accessToken === 'string' &&
    typeof candidate.refreshToken === 'string' &&
    typeof candidate.tokenType === 'string' &&
    typeof candidate.expiresIn === 'number'
  )
}

class AuthService extends BaseService<AuthResponse> {
  protected module = 'Auth'
  protected override api = authApiInstance

  // Authentication related methods
  async login(payload: LoginPayload): ApiPromise<AuthResponse> {
    const user = payload.username
    const isEmail = validInput.isValidEmail(user)

    const data = await this.makeRequest<AuthResponse>({
      method: 'POST',
      url: '/login',
      headers: { 'X-Captcha-Token': payload.captcha },
      data: {
        username: isEmail ? '' : user,
        email: isEmail ? user : '',
        password: payload.password,
      },
    })

    const tokens = isAuthResponse(data) ? data : data.data

    setTokens(tokens)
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
  registerValidate(data: RegisterValidatePayload): ApiPromise<RegisterValidateResponse> {
    return this.makeRequest<RegisterValidateResponse>({
      method: 'POST',
      url: '/register/validate',
      headers: { 'X-Captcha-Token': data.captcha },
      data: {
        folioContrato: data.folioContrato,
        curp: data.curp,
      },
    })
  }
  registerVerify(data: RegisterVerifyPayload): ApiPromise<RegisterVerifyResponse> {
    return this.makeRequest<RegisterVerifyResponse>({
      method: 'POST',
      url: '/register/verify',
      data,
    })
  }
  register(data: RegisterPayload): ApiPromise<null> {
    return this.makeRequest<null>({
      method: 'POST',
      url: '/register',
      headers: { 'X-Captcha-Token': data.captcha },
      data: {
        username: data.username,
        password: data.password,
        registroToken: data.registroToken,
      },
    })
  }

  // Password reset related methods
  passwordForget(user: string, captcha: string): ApiPromise<PasswordForgetResponse> {
    const isEmail = validInput.isValidEmail(user)

    const email = isEmail ? user : ''
    const username = isEmail ? '' : user

    return this.makeRequest<PasswordForgetResponse>({
      method: 'POST',
      url: '/password/forgot',
      headers: { 'X-Captcha-Token': captcha },
      data: { email, username },
    })
  }
  passwordVerify(data: PasswordVerifyPayload): ApiPromise<PasswordVerifyResponse> {
    return this.makeRequest<PasswordVerifyResponse>({
      method: 'POST',
      url: '/password/verify',
      data,
    })
  }
  passwordReset(data: PasswordResetPayload): ApiPromise<null> {
    return this.makeRequest<null>({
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
