import { afterEach, describe, expect, it, vi } from 'vitest'

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllEnvs()
  vi.resetModules()
})

describe('servicios simulados', () => {
  it('autentica y renueva sin red, y rechaza rutas sin mock', async () => {
    vi.stubEnv('VITE_USE_MOCKS', 'true')
    vi.resetModules()
    const { authService } = await import('../authService')
    const { apiInstance, getTokens } = await import('../api.instance')

    await authService.login({
      username: 'usuario',
      password: 'cualquier contraseña',
      captcha: 'captchaToken.value',
    })
    expect(await authService.me()).toMatchObject({ username: 'usuario' })
    expect(await authService.refresh()).toEqual(getTokens())
    await expect(apiInstance.get('/servicio-no-implementado')).rejects.toMatchObject({
      response: { status: 501 },
    })
    await authService.logout()
    expect(getTokens()).toBeNull()
  })

  it('simula el flujo completo de registro', async () => {
    vi.stubEnv('VITE_USE_MOCKS', 'true')
    vi.resetModules()
    const { authService } = await import('../authService')

    const validation = await authService.registerValidate({
      folioContrato: 'MOCK-FOLIO',
      curp: 'MOCK-CURP',
      captcha: 'captchaToken.value',
    })
    expect(validation).toMatchObject({
      success: true,
      data: { idVerificacion: 'mock-verification', expiresIn: 300 },
    })

    const verification = await authService.registerVerify({
      idVerificacion: validation.data.idVerificacion,
      codigo: '123456',
    })
    expect(verification).toMatchObject({
      success: true,
      data: { registroToken: 'mock-registration', expiresIn: 300 },
    })

    await expect(
      authService.register({
        registroToken: verification.data.registroToken,
        username: 'mock-user',
        password: 'mock-password',
        captcha: 'captchaToken.value',
      }),
    ).resolves.toMatchObject({ success: true, data: null })
  })

  it('propaga errores HTTP simulados sin iniciar sesión', async () => {
    vi.stubEnv('VITE_USE_MOCKS', 'true')
    vi.stubEnv('VITE_MOCK_ERROR', 'auth.login')
    vi.resetModules()
    const { authService } = await import('../authService')
    const { getTokens } = await import('../api.instance')

    await expect(
      authService.login({
        username: 'usuario',
        password: 'contraseña',
        captcha: 'captchaToken.value',
      }),
    ).rejects.toMatchObject({
      response: { status: 500, data: { message: 'Error simulado: auth.login' } },
    })
    expect(getTokens()).toBeNull()
  })

  it.each(['auth.refresh', 'auth.me', 'auth.logout'])(
    'propaga un error simulado de %s',
    async (operation) => {
      vi.stubEnv('VITE_USE_MOCKS', 'true')
      vi.resetModules()
      const { authService } = await import('../authService')
      await authService.login({
        username: 'usuario',
        password: 'contraseña',
        captcha: 'captchaToken.value',
      })
      vi.stubEnv('VITE_MOCK_ERROR', operation)
      const requests: Record<string, () => Promise<unknown>> = {
        'auth.refresh': () => authService.refresh(),
        'auth.me': () => authService.me(),
        'auth.logout': () => authService.logout(),
      }

      await expect(requests[operation]!()).rejects.toMatchObject({
        response: { status: 500, data: { message: `Error simulado: ${operation}` } },
      })
    },
  )

  it.each(['auth.registerValidate', 'auth.registerVerify', 'auth.register'])(
    'propaga un error simulado de %s',
    async (operation) => {
      vi.stubEnv('VITE_USE_MOCKS', 'true')
      vi.stubEnv('VITE_MOCK_ERROR', operation)
      vi.resetModules()
      const { authService } = await import('../authService')
      const requests: Record<string, () => Promise<unknown>> = {
        'auth.registerValidate': () =>
          authService.registerValidate({
            folioContrato: 'MOCK-FOLIO',
            curp: 'MOCK-CURP',
            captcha: 'captchaToken.value',
          }),
        'auth.registerVerify': () =>
          authService.registerVerify({ idVerificacion: 'mock-verification', codigo: '123456' }),
        'auth.register': () =>
          authService.register({
            registroToken: 'mock-registration',
            username: 'mock-user',
            password: 'mock-password',
            captcha: 'captchaToken.value',
          }),
      }

      await expect(requests[operation]!()).rejects.toMatchObject({
        response: { status: 500, data: { message: `Error simulado: ${operation}` } },
      })
    },
  )

  it('ignora la configuración de errores si el modo mock está desactivado', async () => {
    vi.stubEnv('VITE_USE_MOCKS', 'false')
    vi.stubEnv('VITE_MOCK_ERROR', 'contract.getContract')
    vi.resetModules()
    vi.useFakeTimers()
    const { contractService } = await import('../contractService')
    const request = contractService.getContract()
    await vi.runAllTimersAsync()
    await expect(request).resolves.toHaveProperty('contract')
  })

  it.each(['contract.getContract', 'payments.getPayments', 'accountStatement.getAccountStatement'])(
    'permite simular un error en %s',
    async (operation) => {
      vi.stubEnv('VITE_USE_MOCKS', 'true')
      vi.stubEnv('VITE_MOCK_ERROR', operation)
      vi.resetModules()
      vi.useFakeTimers()
      const requests: Record<string, () => Promise<unknown>> = {
        'contract.getContract': (await import('../contractService')).contractService.getContract,
        'payments.getPayments': (await import('../paymentsService')).paymentsService.getPayments,
        'accountStatement.getAccountStatement': (await import('../accountStatementService'))
          .accountStatementService.getAccountStatement,
      }
      const request = requests[operation]!()
      await Promise.all([
        expect(request).rejects.toThrow(`Error simulado: ${operation}`),
        vi.runAllTimersAsync(),
      ])
    },
  )
})
