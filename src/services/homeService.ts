import { BaseService } from './baseService'
import type { HomeResponse } from '@/models/HomeResponse'

class HomeService extends BaseService<HomeResponse> {
  protected module = 'Home'
}

export const homeService = new HomeService()
