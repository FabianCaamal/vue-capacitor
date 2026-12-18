import type { AppEvento } from '@/models/AppEvento'
import { BaseService } from './baseService'

class ProximosEventosService extends BaseService<AppEvento> {
  protected module = 'ProximosEventos'
}

export const proximosEventosService = new ProximosEventosService()
