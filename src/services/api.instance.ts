import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios'
import type { AuthResponse } from '@/models/AuthResponse'
import { isNonEmpty } from '@/helpers/isNonEmpty'
import { isMockActive } from '@/mocks/config'
import { mockAdapter } from '@/mocks/authService'

const config = {
  baseURL: import.meta.env.VITE_BASE_API,
  headers: { 'Content-Type': 'application/json' },
  ...(isMockActive ? { adapter: mockAdapter } : {}),
}

export const apiInstance = axios.create(config)
export const authApiInstance = axios.create(config)

// Debe ser una clase: axios clona los objetos planos del config
// (se perdería la identidad), pero conserva las instancias de clase.
class Session {
  tokens: AuthResponse
  refresh?: Promise<AuthResponse>

  constructor(tokens: AuthResponse) {
    this.tokens = tokens
  }
}

let session: Session | null = null
let onSessionExpired: (() => void) | undefined

// ---------- Sesión ----------
function assertValidTokens(value: AuthResponse) {
  const valid =
    isNonEmpty(value?.accessToken) &&
    isNonEmpty(value.refreshToken) &&
    typeof value.tokenType === 'string' &&
    Number.isFinite(value.expiresIn)

  if (!valid) throw new Error('La respuesta de autenticación no contiene tokens válidos.')
}
export function setSessionExpiredHandler(handler: () => void) {
  onSessionExpired = handler
}
export function getTokens() {
  return session?.tokens ?? null
}
export function setTokens(value: AuthResponse) {
  assertValidTokens(value)
  session = new Session(value)
}
export function clearTokens() {
  session = null
}
function expireSession(target: Session) {
  if (session !== target) return
  clearTokens()
  onSessionExpired?.()
}

// ---------- Renovación ----------
async function requestNewTokens(target: Session) {
  try {
    const { data } = await authApiInstance.post<AuthResponse>('/Auth/refresh', {
      refreshToken: target.tokens.refreshToken,
    })
    if (session !== target) throw new Error('La sesión cambió durante la renovación.')

    assertValidTokens(data)
    target.tokens = data
    return data
  } catch (error) {
    const status = axios.isAxiosError(error) ? error.response?.status : undefined
    if (status === 401 || status === 403) expireSession(target)
    throw error
  }
}
export function refreshSession(): Promise<AuthResponse> {
  const current = session
  if (!current) return Promise.reject(new Error('No hay una sesión para renovar.'))

  return (current.refresh ??= requestNewTokens(current).finally(() => {
    current.refresh = undefined
  }))
}

// ---------- Interceptores ----------
interface AuthConfig extends InternalAxiosRequestConfig {
  _session?: Session
  _accessToken?: string
  _retried?: boolean
}

apiInstance.interceptors.request.use((config: AuthConfig) => {
  if (session) {
    config._session = session
    config._accessToken = session.tokens.accessToken
    config.headers.set('Authorization', `Bearer ${config._accessToken}`)
  }
  return config
})

apiInstance.interceptors.response.use(undefined, async (error: AxiosError) => {
  const request = error.config as AuthConfig | undefined
  const owner = request?._session

  // Solo interesan los 401 de la sesión que sigue activa
  if (error.response?.status !== 401 || !request || !owner || owner !== session) throw error

  const tokenIsCurrent = owner.tokens.accessToken === request._accessToken

  if (request._retried) {
    if (tokenIsCurrent) expireSession(owner)
    throw error
  }

  request._retried = true
  if (tokenIsCurrent) await refreshSession()
  if (session !== owner) throw error

  return apiInstance.request(request)
})
