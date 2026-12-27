import type { InternalAxiosRequestConfig } from 'axios'
import type { HomeResponse } from '@/models/HomeResponse'
import { createMockResponse, getMockRoute, success, throwIfMockError } from './mockHelpers'
import type { MockService } from './mockHelpers'

const operation = 'home.getHome'

export const homeServiceMock: MockService = (config: InternalAxiosRequestConfig) => {
  if (getMockRoute(config) !== 'GET /Home') return undefined

  throwIfMockError(config, operation)

  const response: HomeResponse = {
    nombreCliente: 'Carlos Mendoza',
    contratos: [
      {
        idContrato: 1,
        folioContrato: 'MOCK-2324-09123',
        idSituacionContrato: 1,
        situacionContrato: 'Activo',
        activo: true,
        grupo: 2324,
        integrante: 9123,
        vehiculo: {
          nombreVehiculo: 'Hyundai Tucson',
          imgAlmacenamientoBinario:
            'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/r14AAAAASUVORK5CYII=',
          imgTipoMime: 1,
        },
        precio: {
          idPrecio: 1,
          fechaReferenciaPrecio: '2026-01-01',
          precioVehiculo: 185320,
          anioModelo: 2026,
          modelo: 'Tucson',
          costoSeguro: 8000,
          precioBase: 177320,
          claveProducto: 'TUCSON',
          versionProducto: 'Limited',
        },
        ultimoDeposito: {
          precioUltimoDeposito: 5200,
          fechaUltimoDeposito: '2026-11-15',
        },
        pagos: {
          mensualidades: 36,
          pagosRealizados: 12,
          saldoAlCorte: 62400,
          saldoPorVencer: 5200,
          saldoTotal: 122920,
          importeActual: 5200,
          fechaUltimoDeposito: '2026-11-15',
          fechaVencimiento: '2027-01-15',
          fechaEmision: '2026-12-15',
        },
      },
    ],
  }

  return createMockResponse(config, success(response, 'Datos de inicio simulados.'))
}
