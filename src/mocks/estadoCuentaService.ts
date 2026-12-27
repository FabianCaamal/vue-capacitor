import type { InternalAxiosRequestConfig } from 'axios'
import type { AccountStatement } from '@/models/AccountStatement'
import type { PagoRealizado } from '@/models/Payments'
import { createMockResponse, getMockRoute, success, throwIfMockError } from './mockHelpers'
import type { MockService } from './mockHelpers'

const paymentOperations: Record<string, string> = {
  'pagos-realizados': 'accountStatement.getPagosRealizadosByFolio',
  'pagos-pendientes': 'accountStatement.getPagosPendientesByFolio',
}

function mockPaymentResponse(folio: string, pending: boolean): PagoRealizado {
  const movement: PagoRealizado['movimientos'][number] = pending
    ? {
        conceptoMovimiento: 'Mensualidad 13',
        numeroPeriodo: 13,
        noPeriodo: '13',
        fechaMovimiento: '2027-01-15',
        aportacionPeriodica: 5200,
        seguroAuto: 0,
        seguroVida: 0,
        cuotaAdministracion: 0,
        ivaAdministracion: 0,
        cargosCuota: 5200,
        pagos: 0,
        aportacionPeriodicaActual: 5200,
        seguroAutoActual: 0,
        seguroVidaActual: 0,
        cargosCuotaActual: 5200,
        idTipoMovimiento: 2,
        esCargo: true,
        iM_DiasAtraso: 0,
        iM_InteresMensual: 0,
        iM_IvaInteresMensual: 0,
        iM_TotalInteresMensual: 0,
        iM_PagoInteresMensual: 0,
        nombreConceptoMovimiento: 'Mensualidad',
        saldo: 5200,
        iM_SaldoInteresMensual: 0,
      }
    : {
        conceptoMovimiento: 'Mensualidad 12',
        numeroPeriodo: 12,
        noPeriodo: '12',
        fechaMovimiento: '2026-12-15',
        aportacionPeriodica: 5200,
        seguroAuto: 0,
        seguroVida: 0,
        cuotaAdministracion: 0,
        ivaAdministracion: 0,
        cargosCuota: 0,
        pagos: 5200,
        aportacionPeriodicaActual: 5200,
        seguroAutoActual: 0,
        seguroVidaActual: 0,
        cargosCuotaActual: 0,
        idTipoMovimiento: 1,
        esCargo: false,
        iM_DiasAtraso: 0,
        iM_InteresMensual: 0,
        iM_IvaInteresMensual: 0,
        iM_TotalInteresMensual: 0,
        iM_PagoInteresMensual: 0,
        nombreConceptoMovimiento: 'Pago recibido',
        saldo: 0,
        iM_SaldoInteresMensual: 0,
      }

  return {
    folioContrato: folio,
    fechaEmision: '2026-12-15',
    fechaProximoVencimiento: '2027-01-15',
    interesesMoratorios: 0,
    movimientos: [movement],
  }
}

function mockAccountStatement(folio: string): AccountStatement {
  return {
    folioContrato: folio,
    nombreCliente: 'Carlos Mendoza',
    situacionContrato: 'Activo',
    grupo: 2324,
    integrante: 9123,
    distribuidora: 'Hyundai Contigo',
    plan: {
      nombreComercialPlan: 'Plan 36 mensualidades',
      nombrePlan: 'Autofinanciamiento',
      plazo: 36,
    },
    vehiculo: {
      claveVehiculo: 'TUCSON',
      nombreVehiculo: 'Hyundai Tucson',
      anioModelo: 2026,
      precioVehiculo: 185320,
    },
    ultimoDeposito: {
      precioUltimoDeposito: 5200,
      fechaUltimoDeposito: '2026-12-15',
    },
    resumen: {
      mensualidadesAlCorte: 12,
      mensualidadesPorVencer: 24,
      mensualidadesTotales: 36,
      pagosRealizados: 62400,
      porcentajePago: 33,
      porcentajePagoAlCorte: 33,
      saldoAlCorte: 62400,
      saldoPorVencer: 5200,
      saldoTotal: 122920,
      saldoPendienteContrato: 122920,
      interesesMoratorios: 0,
      importeTotal: 122920,
      importeActual: 5200,
      fechaUltimoDeposito: '2026-12-15',
      fechaVencimiento: '2027-01-15',
      fechaEmision: '2026-12-15',
    },
    detalle: [
      {
        concepto: 'Mensualidades',
        claveConcepto: 'MENS',
        mensualidad: 12,
        importePagado: 62400,
        saldoAlCorte: 62400,
        saldoPorVencer: 5200,
        saldoTotal: 122920,
      },
    ],
  }
}

export const estadoCuentaServiceMock: MockService = (config: InternalAxiosRequestConfig) => {
  const route = getMockRoute(config)
  const statementMatch = route.match(/^GET \/EstadoCuenta\/([^/]+)$/)
  const paymentMatch = route.match(
    /^GET \/EstadoCuenta\/([^/]+)\/(pagos-realizados|pagos-pendientes)$/,
  )

  if (!statementMatch && !paymentMatch) return undefined

  const paymentOperation = paymentMatch
    ? paymentOperations[paymentMatch[2] ?? '']
    : undefined
  const operation = statementMatch ? 'accountStatement.getByFolio' : paymentOperation
  if (!operation) return undefined

  throwIfMockError(config, operation)

  if (statementMatch) {
    const folio = statementMatch[1]
    if (!folio) return undefined

    return createMockResponse(
      config,
      success(mockAccountStatement(folio), 'Estado de cuenta simulado.'),
    )
  }

  const folio = paymentMatch?.[1]
  if (!folio) return undefined

  const pending = operation === 'accountStatement.getPagosPendientesByFolio'
  return createMockResponse(
    config,
    success(
      mockPaymentResponse(folio, pending),
      pending ? 'Pagos pendientes simulados.' : 'Pagos realizados simulados.',
    ),
  )
}
