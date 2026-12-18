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

  getMovimientosByFolio(folio: string): ApiPromise<unknown> {
    return this.makeRequest<unknown>({
      method: 'GET',
      url: `/${folio}/movimientos`,
    })
  }

  getPagosRealizadosByFolio(folio: string): ApiPromise<unknown> {
    return this.makeRequest<unknown>({
      method: 'GET',
      url: `/${folio}/pagos-realizados`,
    })
  }

  getPagosPendientesByFolio(folio: string): ApiPromise<unknown> {
    return this.makeRequest<unknown>({
      method: 'GET',
      url: `/${folio}/pagos-pendientes`,
    })
  }
}

export const estadoCuentaService = new EstadoCuentaService()
