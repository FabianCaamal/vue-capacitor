import type { InternalAxiosRequestConfig } from 'axios'
import type {
  AuthResponse,
  RegisterValidateResponse,
  RegisterVerifyResponse,
} from '@/models/AuthResponse'
import type { UserResponse } from '@/models/UserResponse'
import {
  createMockResponse,
  createMockError,
  getMockRoute,
  success,
  throwIfMockError,
  type MockService,
} from './mockHelpers'

type AuthOperation =
  | 'auth.login'
  | 'auth.refresh'
  | 'auth.logout'
  | 'auth.me'
  | 'auth.registerValidate'
  | 'auth.registerVerify'
  | 'auth.register'

const operations: Record<string, AuthOperation> = {
  'POST /Auth/login': 'auth.login',
  'POST /Auth/refresh': 'auth.refresh',
  'POST /Auth/logout': 'auth.logout',
  'GET /Auth/me': 'auth.me',
  'POST /Auth/register/validate': 'auth.registerValidate',
  'POST /Auth/register/verify': 'auth.registerVerify',
  'POST /Auth/register': 'auth.register',
}

const tokens: AuthResponse = {
  accessToken: 'mock-access',
  refreshToken: 'mock-refresh',
  tokenType: 'Bearer',
  expiresIn: 3600,
}

let username = ''

function hasRequiredStrings<const Fields extends readonly string[]>(
  body: unknown,
  fields: Fields,
): body is Record<Fields[number], string> {
  if (typeof body !== 'object' || body === null) return false
  const values = body as Record<string, unknown>
  return fields.every((field) => {
    const value = values[field]
    return typeof value === 'string' && value.trim().length > 0
  })
}

function getRequestBody(config: InternalAxiosRequestConfig): unknown {
  return typeof config.data === 'string' ? JSON.parse(config.data) : config.data
}

export const authServiceMock: MockService = (config: InternalAxiosRequestConfig) => {
  const operation = operations[getMockRoute(config)]
  if (!operation) return undefined

  throwIfMockError(config, operation)

  if (operation === 'auth.login') {
    const body = getRequestBody(config)
    if (
      typeof body !== 'object' ||
      body === null ||
      !hasRequiredStrings(body, ['password']) ||
      (!hasRequiredStrings(body, ['username']) && !hasRequiredStrings(body, ['email']))
    ) {
      throw createMockError(config, 400, 'Introduce un usuario y una contraseña.')
    }

    const loginBody = body as Record<string, unknown>
    username =
      typeof loginBody.username === 'string' && loginBody.username
        ? loginBody.username
        : typeof loginBody.email === 'string'
          ? loginBody.email
          : ''
    return createMockResponse(config, tokens)
  }

  if (operation === 'auth.refresh') return createMockResponse(config, tokens)

  if (operation === 'auth.logout') {
    username = ''
    return createMockResponse(config, undefined)
  }

  if (operation === 'auth.me') {
    if (!config.headers.get('Authorization')) {
      throw createMockError(config, 401, 'Sin sesión simulada.')
    }
    const user: UserResponse = { idUsuario: 'mock-user', username, email: '', emailVerified: false }
    return createMockResponse(config, user)
  }

  if (operation === 'auth.registerValidate') {
    const body = getRequestBody(config)
    if (!hasRequiredStrings(body, ['folioContrato', 'curp'])) {
      throw createMockError(config, 400, 'Introduce un folio de contrato y una CURP.')
    }
    const data: RegisterValidateResponse = { idVerificacion: 'mock-verification', expiresIn: 300 }
    return createMockResponse(config, success(data, 'Datos validados correctamente.'))
  }

  if (operation === 'auth.registerVerify') {
    const body = getRequestBody(config)
    if (!hasRequiredStrings(body, ['idVerificacion', 'codigo'])) {
      throw createMockError(config, 400, 'Introduce el código de verificación.')
    }
    const data: RegisterVerifyResponse = { registroToken: 'mock-registration', expiresIn: 300 }
    return createMockResponse(config, success(data, 'Código verificado correctamente.'))
  }

  const body = getRequestBody(config)
  if (!hasRequiredStrings(body, ['registroToken', 'username', 'password'])) {
    throw createMockError(config, 400, 'Completa los datos de registro.')
  }
  return createMockResponse(config, success(null, 'Registro completado correctamente.'))
}
