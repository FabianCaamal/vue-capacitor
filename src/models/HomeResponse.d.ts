export interface HomeResponse {
  nombreCliente: string
  contratos: Contrato[]
}

export interface Contrato {
  idContrato: number
  folioContrato: string
  idSituacionContrato: number
  situacionContrato: string
  activo: boolean
  grupo: number
  integrante: number
  vehiculo: Vehiculo
  precio: Precio
  ultimoDeposito: UltimoDeposito
  pagos: Pagos
}

export interface Vehiculo {
  idProducto: number
  claveVehiculo: string
  nombreVehiculo: string
  descripcionVehiculo: string
}

export interface Precio {
  idPrecio: number
  fechaReferenciaPrecio: string
  precioVehiculo: number
  anioModelo: number
  modelo: string
  costoSeguro: number
  precioBase: number
  claveProducto: string
  versionProducto: string
}

export interface UltimoDeposito {
  precioUltimoDeposito: number
  fechaUltimoDeposito: string
}

export interface Pagos {
  mensualidades: number
  pagosRealizados: number
  saldoAlCorte: number
  saldoPorVencer: number
  saldoTotal: number
  importeActual: number
  fechaUltimoDeposito: string
  fechaVencimiento: null | string
  fechaEmision: string
}
