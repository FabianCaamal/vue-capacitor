import { afterEach, describe, expect, it, vi } from 'vitest'

afterEach(() => {
  vi.unstubAllEnvs()
  vi.resetModules()
})

describe('mock adapter de servicios protegidos', () => {
  it('conserva el flujo mock de autenticación', async () => {
    vi.stubEnv('VITE_USE_MOCKS', 'true')
    vi.resetModules()
    const { authService } = await import('@/services/authService')

    await authService.login({
      username: 'usuario',
      password: 'cualquier contraseña',
      captcha: 'captcha-token',
    })

    await expect(authService.me()).resolves.toMatchObject({ username: 'usuario' })
    await expect(authService.logout()).resolves.toBeUndefined()
  })

  it('responde las solicitudes de inicio y próximos eventos', async () => {
    vi.stubEnv('VITE_USE_MOCKS', 'true')
    vi.resetModules()
    const { apiInstance } = await import('@/services/api.instance')

    const [homeResponse, eventsResponse] = await Promise.all([
      apiInstance.get('/Home'),
      apiInstance.get('/Evento/ProximosEventos'),
    ])

    expect(homeResponse.data).toMatchObject({
      success: true,
      data: { nombreCliente: 'Carlos Mendoza', contratos: [{ folioContrato: 'MOCK-2324-09123' }] },
    })
    expect(eventsResponse.data).toMatchObject({
      success: true,
      data: [{ distribuidor: 'Hyundai Contigo' }],
    })
  })

  it('responde pagos realizados y pendientes para el folio solicitado', async () => {
    vi.stubEnv('VITE_USE_MOCKS', 'true')
    vi.resetModules()
    const { apiInstance } = await import('@/services/api.instance')
    const folio = 'MOCK-2324-09123'

    const [realizedResponse, pendingResponse] = await Promise.all([
      apiInstance.get(`/EstadoCuenta/${folio}/pagos-realizados`),
      apiInstance.get(`/EstadoCuenta/${folio}/pagos-pendientes`),
    ])

    expect(realizedResponse.data).toMatchObject({
      success: true,
      data: { folioContrato: folio, movimientos: [{ pagos: 5200, esCargo: false }] },
    })
    expect(pendingResponse.data).toMatchObject({
      success: true,
      data: { folioContrato: folio, movimientos: [{ cargosCuota: 5200, esCargo: true }] },
    })
  })

  it('responde el estado de cuenta del folio solicitado', async () => {
    vi.stubEnv('VITE_USE_MOCKS', 'true')
    vi.resetModules()
    const { apiInstance } = await import('@/services/api.instance')
    const folio = 'MOCK-2324-09123'

    const response = await apiInstance.get(`/EstadoCuenta/${folio}`)

    expect(response.data).toMatchObject({
      success: true,
      data: {
        folioContrato: folio,
        plan: { plazo: 36 },
        resumen: { mensualidadesTotales: 36, porcentajePago: 33 },
      },
    })
  })
})
