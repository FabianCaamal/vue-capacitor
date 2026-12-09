import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios'
import type { AuthResponse } from '@/models/AuthResponse'

const config = {
  baseURL: import.meta.env.VITE_BASE_API,
  headers: { 'Content-Type': 'application/json' },
}

export const apiInstance = axios.create(config)
export const authApiInstance = axios.create(config)

let tokens: AuthResponse | null = null
let generation = 0
let sessionId = 0
let refreshInFlight: Promise<AuthResponse> | null = null
let onSessionExpired: (() => void) | undefined

export function setSessionExpiredHandler(handler: () => void) {
  onSessionExpired = handler
}

export function getTokens() {
  return tokens
}

function updateTokens(value: AuthResponse) {
  if (
    !value ||
    typeof value.accessToken !== 'string' ||
    !value.accessToken.trim() ||
    typeof value.refreshToken !== 'string' ||
    !value.refreshToken.trim() ||
    typeof value.tokenType !== 'string' ||
    typeof value.expiresIn !== 'number' ||
    !Number.isFinite(value.expiresIn)
  ) {
    throw new Error('La respuesta de autenticación no contiene tokens válidos.')
  }
  tokens = value
  generation++
}

export function setTokens(value: AuthResponse) {
  updateTokens(value)
  sessionId++
  refreshInFlight = null
}

export function clearTokens() {
  tokens = null
  generation++
  sessionId++
  refreshInFlight = null
}

function expireSession(expectedGeneration: number) {
  if (generation !== expectedGeneration) return
  clearTokens()
  onSessionExpired?.()
}

export function refreshSession(): Promise<AuthResponse> {
  if (refreshInFlight) return refreshInFlight
  if (!tokens) return Promise.reject(new Error('No hay una sesión para renovar.'))

  const currentGeneration = generation
  const refreshToken = tokens.refreshToken
  const request = authApiInstance
    .post<AuthResponse>('/Auth/refresh', { refreshToken })
    .then(({ data }) => {
      if (generation !== currentGeneration) {
        throw new Error('La sesión cambió durante la renovación.')
      }
      updateTokens(data)
      return data
    })
    .catch((error: unknown) => {
      if (axios.isAxiosError(error) && [401, 403].includes(error.response?.status ?? 0)) {
        expireSession(currentGeneration)
      }
      throw error
    })
    .finally(() => {
      if (refreshInFlight === request) refreshInFlight = null
    })

  refreshInFlight = request
  return request
}

interface RetryConfig extends InternalAxiosRequestConfig {
  _authRetry?: boolean
  _authGeneration?: number
  _accessToken?: string
  _sessionId?: number
}

apiInstance.interceptors.request.use((config: RetryConfig) => {
  if (tokens) {
    config.headers.set('Authorization', `Bearer ${tokens.accessToken}`)
    config._authGeneration = generation
    config._accessToken = tokens.accessToken
    config._sessionId = sessionId
  }
  return config
})

apiInstance.interceptors.response.use(undefined, async (error: AxiosError) => {
  const request = error.config as RetryConfig | undefined
  if (error.response?.status !== 401 || !request || request._authRetry || !request._accessToken) {
    if (
      error.response?.status === 401 &&
      request?._authRetry &&
      request._authGeneration !== undefined
    ) {
      expireSession(request._authGeneration)
    }
    return Promise.reject(error)
  }

  request._authRetry = true
  if (!tokens || request._sessionId !== sessionId) return Promise.reject(error)

  if (request._authGeneration === generation) {
    await refreshSession()
  }
  if (!tokens || request._sessionId !== sessionId) return Promise.reject(error)
  return apiInstance.request(request)
})
