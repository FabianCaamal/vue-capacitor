export interface PagoRealizado {
  folioContrato: string
  fechaEmision: string
  fechaProximoVencimiento: string
  interesesMoratorios: number
  movimientos: Movimiento[]
}

export interface Movimiento {
  conceptoMovimiento: string
  numeroPeriodo: number
  noPeriodo: string
  fechaMovimiento: string
  aportacionPeriodica: number
  seguroAuto: number
  seguroVida: number
  cuotaAdministracion: number
  ivaAdministracion: number
  cargosCuota: number
  pagos: number
  aportacionPeriodicaActual: number
  seguroAutoActual: number
  seguroVidaActual: number
  cargosCuotaActual: number
  idTipoMovimiento: number
  esCargo: boolean
  iM_DiasAtraso: number
  iM_InteresMensual: number
  iM_IvaInteresMensual: number
  iM_TotalInteresMensual: number
  iM_PagoInteresMensual: number
  nombreConceptoMovimiento: string | null
  saldo: number
  iM_SaldoInteresMensual: number
}
