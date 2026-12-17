import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import type { Contrato } from '@/models/HomeResponse'
import type { AccountStatement } from '@/models/AccountStatement'
import { estadoCuentaService } from '@/services/estadoCuentaService'
import { useAccountStatementStore } from '@/stores/accountStatement.store'
import { useContractStore } from '@/stores/contract.store'

vi.mock('@/services/estadoCuentaService', () => ({
  estadoCuentaService: {
    getByFolio: vi.fn(),
  },
}))

describe('account statement store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.mocked(estadoCuentaService.getByFolio).mockReset()
  })

  it('reloads account statement when the selected contract folio changes', async () => {
    const contractStore = useContractStore()
    const accountStore = useAccountStatementStore()
    contractStore.contractList = [
      { folioContrato: 'FOLIO-1' } as Contrato,
      { folioContrato: 'FOLIO-2' } as Contrato,
    ]

    vi.mocked(estadoCuentaService.getByFolio).mockImplementation(async (folio) => ({
      data: { folioContrato: folio } as AccountStatement,
    }) as Awaited<ReturnType<typeof estadoCuentaService.getByFolio>>)

    await accountStore.load()
    expect(estadoCuentaService.getByFolio).toHaveBeenLastCalledWith('FOLIO-1')
    expect(accountStore.folioLoaded).toBe('FOLIO-1')

    await accountStore.load()
    expect(estadoCuentaService.getByFolio).toHaveBeenCalledTimes(1)

    contractStore.selectFolio('FOLIO-2')
    await accountStore.load()

    expect(estadoCuentaService.getByFolio).toHaveBeenLastCalledWith('FOLIO-2')
    expect(accountStore.folioLoaded).toBe('FOLIO-2')
    expect(accountStore.accountMovements?.folioContrato).toBe('FOLIO-2')
  })
})
