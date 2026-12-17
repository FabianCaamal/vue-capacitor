import type { ApiPromise } from '@/models/ApiResponse'
import { BaseService } from './baseService'
import type { AccountStatement } from '@/models/AccountStatement'

class EstadoCuentaService extends BaseService<AccountStatement> {
  protected module = 'EstadoCuenta'

  getByFolio(folio: string): ApiPromise<AccountStatement> {
    return this.makeRequest<AccountStatement>({
      method: 'GET',
      url: `/${folio}`,
    })
  }
}

export const estadoCuentaService = new EstadoCuentaService()
