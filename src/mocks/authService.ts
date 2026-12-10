import { AxiosError, type AxiosAdapter, type InternalAxiosRequestConfig } from 'axios'
import type { AuthResponse } from '@/models/AuthResponse'
import type { UserResponse } from '@/models/UserResponse'
import { shouldFailMock } from './config'

const tokens: AuthResponse = {
  accessToken: 'mock-access',
  refreshToken: 'mock-refresh',
  tokenType: 'Bearer',
  expiresIn: 3600,
}

let username = ''

function failure(config: InternalAxiosRequestConfig, status: number, message: string): AxiosError {
  return new AxiosError(message, 'ERR_BAD_RESPONSE', config, undefined, {
    data: { message },
    status,
    statusText: message,
    headers: {},
    config,
  })
}

export const mockAdapter: AxiosAdapter = async (config) => {
  const route = `${config.method?.toUpperCase()} ${config.url}`
  const operations: Record<string, string> = {
    'POST /Auth/login': 'auth.login',
    'POST /Auth/refresh': 'auth.refresh',
    'POST /Auth/logout': 'auth.logout',
    'GET /Auth/me': 'auth.me',
  }
  const operation = operations[route]
  if (!operation) throw failure(config, 501, `Mock no implementado: ${route}`)
  if (shouldFailMock(operation)) throw failure(config, 500, `Error simulado: ${operation}`)

  let data: AuthResponse | UserResponse | undefined
  if (operation === 'auth.login') {
    const body: unknown = typeof config.data === 'string' ? JSON.parse(config.data) : config.data
    if (
      typeof body !== 'object' ||
      body === null ||
      !('username' in body) ||
      typeof body.username !== 'string' ||
      !body.username.trim() ||
      !('password' in body) ||
      typeof body.password !== 'string' ||
      !body.password
    ) {
      throw failure(config, 400, 'Introduce un usuario y una contraseña.')
    }
    username = body.username
    data = tokens
  } else if (operation === 'auth.refresh') {
    data = tokens
  } else if (operation === 'auth.me') {
    if (!config.headers.get('Authorization')) throw failure(config, 401, 'Sin sesión simulada.')
    data = { idUsuario: 'mock-user', username, email: '', emailVerified: false }
  } else {
    username = ''
  }
  return { data, status: 200, statusText: 'OK', headers: {}, config }
}
