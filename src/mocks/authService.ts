import { AxiosError, type AxiosAdapter, type InternalAxiosRequestConfig } from 'axios'
import type {
  AuthResponse,
  RegisterValidateResponse,
  RegisterVerifyResponse,
} from '@/models/AuthResponse'
import type { ApiResponse } from '@/models/ApiResponse'
import type { UserResponse } from '@/models/UserResponse'
import { shouldFailMock } from './config'
import { awaitFunction } from '@/helpers/awaitFunction'

type MockResponse =
  | AuthResponse
  | UserResponse
  | ApiResponse<RegisterValidateResponse>
  | ApiResponse<RegisterVerifyResponse>
  | ApiResponse<null>

const tokens: AuthResponse = {
  accessToken: 'mock-access',
  refreshToken: 'mock-refresh',
  tokenType: 'Bearer',
  expiresIn: 3600,
}
const operations: Record<string, string> = {
  'POST /Auth/login': 'auth.login',
  'POST /Auth/refresh': 'auth.refresh',
  'POST /Auth/logout': 'auth.logout',
  'GET /Auth/me': 'auth.me',
  'POST /Auth/register/validate': 'auth.registerValidate',
  'POST /Auth/register/verify': 'auth.registerVerify',
  'POST /Auth/register': 'auth.register',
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

function success<T>(data: T, message: string): ApiResponse<T> {
  return {
    success: true,
    code: 'OK',
    message,
    data,
    traceId: 'mock-trace',
    errors: null,
  }
}

export const mockAdapter: AxiosAdapter = async (config) => {
  const route = `${config.method?.toUpperCase()} ${config.url}`
  await awaitFunction(100)

  const operation = operations[route]
  if (!operation) throw failure(config, 501, `Mock no implementado: ${route}`)
  if (shouldFailMock(operation)) throw failure(config, 500, `Error simulado: ${operation}`)

  let data: MockResponse | undefined
  if (operation === 'auth.login') {
    const body: unknown = typeof config.data === 'string' ? JSON.parse(config.data) : config.data
    if (
      typeof body !== 'object' ||
      body === null ||
      !hasRequiredStrings(body, ['password']) ||
      (!hasRequiredStrings(body, ['username']) && !hasRequiredStrings(body, ['email']))
    ) {
      throw failure(config, 400, 'Introduce un usuario y una contraseña.')
    }
    const loginBody = body as Record<string, unknown>
    username =
      typeof loginBody.username === 'string' && loginBody.username
        ? loginBody.username
        : typeof loginBody.email === 'string'
          ? loginBody.email
          : ''
    data = tokens
  } else if (operation === 'auth.refresh') {
    data = tokens
  } else if (operation === 'auth.me') {
    if (!config.headers.get('Authorization')) throw failure(config, 401, 'Sin sesión simulada.')
    data = { idUsuario: 'mock-user', username, email: '', emailVerified: false }
  } else if (operation === 'auth.registerValidate') {
    const body: unknown = typeof config.data === 'string' ? JSON.parse(config.data) : config.data
    if (!hasRequiredStrings(body, ['folioContrato', 'curp'])) {
      throw failure(config, 400, 'Introduce un folio de contrato y una CURP.')
    }
    data = success(
      { idVerificacion: 'mock-verification', expiresIn: 300 },
      'Datos validados correctamente.',
    )
  } else if (operation === 'auth.registerVerify') {
    const body: unknown = typeof config.data === 'string' ? JSON.parse(config.data) : config.data
    if (!hasRequiredStrings(body, ['idVerificacion', 'codigo'])) {
      throw failure(config, 400, 'Introduce el código de verificación.')
    }
    data = success(
      { registroToken: 'mock-registration', expiresIn: 300 },
      'Código verificado correctamente.',
    )
  } else if (operation === 'auth.register') {
    const body: unknown = typeof config.data === 'string' ? JSON.parse(config.data) : config.data
    if (!hasRequiredStrings(body, ['registroToken', 'username', 'password'])) {
      throw failure(config, 400, 'Completa los datos de registro.')
    }
    data = success(null, 'Registro completado correctamente.')
  } else {
    username = ''
  }
  return { data, status: 200, statusText: 'OK', headers: {}, config }
}
