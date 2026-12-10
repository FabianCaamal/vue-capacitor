import { describe, expect, it, vi } from 'vitest'
import { loadSessionData } from '../session'

vi.mock('@/services/authService', () => ({
  authService: {
    me: vi.fn<() => Promise<never>>().mockRejectedValue(new Error('Error simulado: auth.me')),
  },
}))
vi.mock('@/stores/contract.store', () => ({
  useContractStore: () => ({ load: () => Promise.reject(new Error('Error simulado')) }),
}))
vi.mock('@/stores/payments.store', () => ({
  usePaymentsStore: () => ({ load: () => Promise.resolve() }),
}))
vi.mock('@/stores/accountStatement.store', () => ({
  useAccountStatementStore: () => ({ load: () => Promise.resolve() }),
}))

describe('carga de sesión', () => {
  it('registra fallos sin rechazos no controlados y conserva los resultados', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {})
    const results = await loadSessionData()

    expect(results.map((result) => result.status)).toEqual(['rejected', 'fulfilled', 'fulfilled'])
    expect(log).toHaveBeenCalledWith('No se pudo obtener el usuario de la sesión.')
    expect(log).toHaveBeenCalledWith('No se pudo cargar: contrato.')
    log.mockRestore()
  })
})
