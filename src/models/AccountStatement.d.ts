export interface AccountStatement {
  folioContrato: string
  nombreCliente: string
  situacionContrato: string
  grupo: number
  integrante: number
  distribuidora: string
  plan: Plan
  vehiculo: Vehiculo
  ultimoDeposito: UltimoDeposito
  resumen: Resumen
  detalle: Detalle[]
}

export interface Plan {
  nombreComercialPlan: string
  nombrePlan: string
  plazo: number
}

export interface Vehiculo {
  claveVehiculo: string
  nombreVehiculo: string
  anioModelo: number
  precioVehiculo: number
}

export interface UltimoDeposito {
  precioUltimoDeposito: number
  fechaUltimoDeposito: string
}

export interface Resumen {
  mensualidades: number
  pagosRealizados: number
  saldoAlCorte: number
  saldoPorVencer: number
  saldoTotal: number
  importeActual: number
  fechaUltimoDeposito: string
  fechaVencimiento: string | null
  fechaEmision: string
}

export interface Detalle {
  concepto: string
  claveConcepto: string
  mensualidad: number
  importePagado: number
  saldoAlCorte: number
  saldoPorVencer: number
  saldoTotal: number
}
