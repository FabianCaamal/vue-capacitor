import type { AppEvento } from '@/models/AppEvento'
import type { ApiPromise } from '@/models/ApiResponse'
import { BaseService } from './baseService'

class ProximosEventosService extends BaseService<AppEvento> {
  protected module = 'Evento'

  async getProximos(): ApiPromise<AppEvento[]> {
    return this.makeRequest({
      method: 'GET',
      url: '/ProximosEventos',
    })
  }
}

export const proximosEventosService = new ProximosEventosService()
