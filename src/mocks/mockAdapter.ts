import type { AxiosAdapter } from 'axios'
import { awaitFunction } from '@/helpers/awaitFunction'
import { authServiceMock } from './authService'
import { estadoCuentaServiceMock } from './estadoCuentaService'
import { eventsServiceMock } from './eventsService'
import { homeServiceMock } from './homeService'
import { createMockError, getMockRoute, type MockService } from './mockHelpers'

const services: MockService[] = [
  authServiceMock,
  homeServiceMock,
  eventsServiceMock,
  estadoCuentaServiceMock,
]

export const mockAdapter: AxiosAdapter = async (config) => {
  await awaitFunction(100)

  for (const service of services) {
    const response = await service(config)
    if (response) return response
  }

  const route = getMockRoute(config)
  throw createMockError(config, 501, `Mock no implementado: ${route}`)
}
