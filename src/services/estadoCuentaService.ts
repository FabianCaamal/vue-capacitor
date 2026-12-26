import type { ApiPromise } from '@/models/ApiResponse'
import { BaseService } from './baseService'
import type { AccountStatement } from '@/models/AccountStatement'
import type { PagoRealizado } from '@/models/Payments'

class EstadoCuentaService extends BaseService<AccountStatement> {
  protected module = 'EstadoCuenta'

  getByFolio(folio: string): ApiPromise<AccountStatement> {
    return this.makeRequest<AccountStatement>({
      method: 'GET',
      url: `/${folio}`,
    })
  }

  getMovimientosByFolio(folio: string): ApiPromise<PagoRealizado> {
    return this.makeRequest<PagoRealizado>({
      method: 'GET',
      url: `/${folio}/movimientos`,
    })
  }

  getPagosRealizadosByFolio(folio: string): ApiPromise<PagoRealizado> {
    return this.makeRequest<PagoRealizado>({
      method: 'GET',
      url: `/${folio}/pagos-realizados`,
    })
  }

  getPagosPendientesByFolio(folio: string): ApiPromise<PagoRealizado> {
    return this.makeRequest<PagoRealizado>({
      method: 'GET',
      url: `/${folio}/pagos-pendientes`,
    })
  }

  async getPdfByFolio(folio: string): Promise<Blob> {
    const response = await this.api.request<Blob>({
      method: 'GET',
      url: `/${this.module}/${folio}/pdf`,
      responseType: 'blob',
    })
    return response.data
  }
}

export const estadoCuentaService = new EstadoCuentaService()
