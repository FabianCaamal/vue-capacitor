import type { InternalAxiosRequestConfig } from 'axios'
import type { AppEvento } from '@/models/AppEvento'
import { createMockResponse, getMockRoute, success, throwIfMockError } from './mockHelpers'
import type { MockService } from './mockHelpers'

const operation = 'events.getProximos'

export const eventsServiceMock: MockService = (config: InternalAxiosRequestConfig) => {
  if (getMockRoute(config) !== 'GET /Evento/ProximosEventos') return undefined

  throwIfMockError(config, operation)

  const events: AppEvento[] = [
    {
      distribuidor: 'Hyundai Contigo',
      fechaEvento: '2027-01-15T11:00:00',
      razonSocial: 'Hyundai Contigo',
      calle: 'Avenida Insurgentes Sur',
      noExterior: '1234',
      noInterior: '',
      colonia: 'Del Valle',
      delegacionMunicipio: 'Benito Juárez',
      cp: '03100',
      estado: 'Ciudad de México',
    },
    {
      distribuidor: 'Hyundai Contigo',
      fechaEvento: '2027-02-20T11:00:00',
      razonSocial: 'Hyundai Contigo',
      calle: 'Avenida Insurgentes Sur',
      noExterior: '1234',
      noInterior: '',
      colonia: 'Del Valle',
      delegacionMunicipio: 'Benito Juárez',
      cp: '03100',
      estado: 'Ciudad de México',
    },
    {
      distribuidor: 'Hyundai Contigo',
      fechaEvento: '2027-03-25T11:00:00',
      razonSocial: 'Hyundai Contigo',
      calle: 'Avenida Insurgentes Sur',
      noExterior: '1234',
      noInterior: '',
      colonia: 'Del Valle',
      delegacionMunicipio: 'Benito Juárez',
      cp: '03100',
      estado: 'Ciudad de México',
    },
    {
      distribuidor: 'Hyundai Contigo',
      fechaEvento: '2027-04-30T11:00:00',
      razonSocial: 'Hyundai Contigo',
      calle: 'Avenida Insurgentes Sur',
      noExterior: '1234',
      noInterior: '',
      colonia: 'Del Valle',
      delegacionMunicipio: 'Benito Juárez',
      cp: '03100',
      estado: 'Ciudad de México',
    },
  ]

  return createMockResponse(config, success(events, 'Eventos próximos simulados.'))
}
