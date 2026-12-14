import {
  AxiosError,
  type AxiosAdapter,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from 'axios'
import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  apiInstance,
  authApiInstance,
  clearTokens,
  getTokens,
  setSessionExpiredHandler,
  setTokens,
} from '../api.instance'
import { authService } from '../authService'
import { BaseService } from '../baseService'

const initialTokens = {
  accessToken: 'access-inicial',
  refreshToken: 'refresh-inicial',
  tokenType: 'Bearer',
  expiresIn: 60,
}
const renewedTokens = {
  accessToken: 'access-renovado',
  refreshToken: 'refresh-renovado',
  tokenType: 'Bearer',
  expiresIn: 60,
}

const originalApiAdapter = apiInstance.defaults.adapter
const originalAuthAdapter = authApiInstance.defaults.adapter

function success(config: InternalAxiosRequestConfig, data: unknown) {
  return { data, status: 200, statusText: 'OK', headers: {}, config }
}

function unauthorized(config: InternalAxiosRequestConfig) {
  const response = { ...success(config, {}), status: 401 }
  return new AxiosError('Unauthorized', 'ERR_BAD_REQUEST', config, undefined, response)
}

afterEach(() => {
  clearTokens()
  setSessionExpiredHandler(() => {})
  apiInstance.defaults.adapter = originalApiAdapter
  authApiInstance.defaults.adapter = originalAuthAdapter
})

describe('servicios HTTP', () => {
  it('envía login y logout con su contrato y mantiene tokens solo en memoria', async () => {
    const adapter = vi.fn<AxiosAdapter>(async (config) => {
      if (config.url === '/Auth/login') return success(config, initialTokens)
      expect(config.url).toBe('/Auth/logout')
      expect(JSON.parse(config.data)).toEqual({ refreshToken: initialTokens.refreshToken })
      expect(config.headers.get('Authorization')).toBe(`Bearer ${initialTokens.accessToken}`)
      return success(config, {})
    })
    authApiInstance.defaults.adapter = adapter

    await authService.login({
      username: 'usuario',
      password: 'contraseña',
      captcha: 'captchaToken.value',
    })
    expect(adapter).toHaveBeenCalledTimes(1)
    const loginConfig = vi.mocked(adapter).mock.calls[0]![0]
    expect(JSON.parse(loginConfig.data)).toEqual({
      username: 'usuario',
      email: '',
      password: 'contraseña',
    })
    expect(getTokens()).toEqual(initialTokens)
    await authService.logout()
    expect(getTokens()).toBeNull()
    expect(adapter).toHaveBeenCalledTimes(2)
  })

  it('comparte una renovación entre solicitudes 401 y reintenta con el token nuevo', async () => {
    setTokens(initialTokens)
    let resolveRefresh!: (value: typeof renewedTokens) => void
    const pending = new Promise<typeof renewedTokens>((resolve) => {
      resolveRefresh = resolve
    })
    const refresh = vi.fn<AxiosAdapter>(async (config) => {
      expect(config.url).toBe('/Auth/refresh')
      expect(JSON.parse(config.data)).toEqual({ refreshToken: initialTokens.refreshToken })
      return success(config, await pending)
    })
    authApiInstance.defaults.adapter = refresh
    const api = vi.fn<AxiosAdapter>(async (config) => {
      if (config.headers.get('Authorization') === `Bearer ${initialTokens.accessToken}`) {
        throw unauthorized(config)
      }
      expect(config.headers.get('Authorization')).toBe(`Bearer ${renewedTokens.accessToken}`)
      return success(config, { ok: true })
    })
    apiInstance.defaults.adapter = api
    class ProfileService extends BaseService<{ ok: boolean }> {
      protected module = 'profile'
    }
    const service = new ProfileService()
    const first = service.get<{ ok: boolean }>()
    const second = service.post<{ ok: boolean }, { name: string }>({ name: 'test' })
    await vi.waitFor(() => expect(refresh).toHaveBeenCalledTimes(1))
    resolveRefresh(renewedTokens)
    expect(await Promise.all([first, second])).toEqual([{ ok: true }, { ok: true }])
    expect(api).toHaveBeenCalledTimes(4)
    expect(getTokens()).toEqual(renewedTokens)
  })

  it('termina la sesión si el refresh responde 401, sin reintentar indefinidamente', async () => {
    setTokens(initialTokens)
    const expired = vi.fn<() => void>()
    setSessionExpiredHandler(expired)
    apiInstance.defaults.adapter = vi.fn<AxiosAdapter>(async (config) => {
      throw unauthorized(config)
    })
    authApiInstance.defaults.adapter = vi.fn<AxiosAdapter>(async (config) => {
      throw unauthorized(config)
    })

    await expect(apiInstance.get('/protected')).rejects.toMatchObject({ response: { status: 401 } })
    expect(expired).toHaveBeenCalledTimes(1)
    expect(getTokens()).toBeNull()
    expect(authApiInstance.defaults.adapter).toHaveBeenCalledTimes(1)
  })

  it('cierra la sesión si el reintento también responde 401', async () => {
    setTokens(initialTokens)
    const expired = vi.fn<() => void>()
    setSessionExpiredHandler(expired)
    apiInstance.defaults.adapter = vi.fn<AxiosAdapter>(async (config) => {
      throw unauthorized(config)
    })
    authApiInstance.defaults.adapter = vi.fn<AxiosAdapter>(async (config) =>
      success(config, renewedTokens),
    )

    await expect(apiInstance.get('/protected')).rejects.toMatchObject({ response: { status: 401 } })
    expect(apiInstance.defaults.adapter).toHaveBeenCalledTimes(2)
    expect(expired).toHaveBeenCalledTimes(1)
    expect(getTokens()).toBeNull()
  })

  it('propaga errores de red al renovar sin cerrar la sesión', async () => {
    setTokens(initialTokens)
    const expired = vi.fn<() => void>()
    setSessionExpiredHandler(expired)
    apiInstance.defaults.adapter = vi.fn<AxiosAdapter>(async (config) => {
      throw unauthorized(config)
    })
    authApiInstance.defaults.adapter = vi.fn<AxiosAdapter>(async () => {
      throw new Error('Sin conexión')
    })

    await expect(apiInstance.get('/protected')).rejects.toThrow('Sin conexión')
    expect(expired).not.toHaveBeenCalled()
    expect(getTokens()).toEqual(initialTokens)
  })

  it('no revive la sesión al completar un refresh después de cerrar sesión', async () => {
    setTokens(initialTokens)
    let resolveRefresh!: (value: typeof renewedTokens) => void
    const pending = new Promise<typeof renewedTokens>((resolve) => {
      resolveRefresh = resolve
    })
    const adapter = vi.fn<AxiosAdapter>(async (config) => success(config, await pending))
    authApiInstance.defaults.adapter = adapter
    const refresh = authService.refresh()
    await vi.waitFor(() => expect(adapter).toHaveBeenCalledTimes(1))
    clearTokens()
    resolveRefresh(renewedTokens)
    await expect(refresh).rejects.toThrow('La sesión cambió')
    expect(getTokens()).toBeNull()
  })

  it('no reintenta solicitudes de una sesión anterior con el token de otra', async () => {
    setTokens(initialTokens)
    let rejectRequest!: (error: AxiosError) => void
    let requestConfig!: InternalAxiosRequestConfig
    apiInstance.defaults.adapter = vi.fn<AxiosAdapter>((config) => {
      requestConfig = config
      return new Promise<AxiosResponse>((_, reject) => {
        rejectRequest = reject
      })
    })
    const request = apiInstance.get('/protected')
    await vi.waitFor(() => expect(rejectRequest).toBeDefined())
    setTokens(renewedTokens)
    rejectRequest(unauthorized(requestConfig))
    await expect(request).rejects.toMatchObject({ response: { status: 401 } })
    expect(apiInstance.defaults.adapter).toHaveBeenCalledTimes(1)
    expect(getTokens()).toEqual(renewedTokens)
  })

  it('limpia los tokens aunque falle logout y rechaza respuestas de login inválidas', async () => {
    setTokens(initialTokens)
    authApiInstance.defaults.adapter = vi.fn<AxiosAdapter>(async () => {
      throw new Error('Sin conexión')
    })
    await expect(authService.logout()).rejects.toThrow('Sin conexión')
    expect(getTokens()).toBeNull()

    authApiInstance.defaults.adapter = vi.fn<AxiosAdapter>(async (config) => success(config, {}))
    await expect(
      authService.login({
        username: 'usuario',
        password: 'contraseña',
        captcha: 'captchaToken.value',
      }),
    ).rejects.toThrow('tokens válidos')
    expect(getTokens()).toBeNull()
  })
})
