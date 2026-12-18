import { defineStore } from 'pinia'
import type { Movimiento } from '@/models/Payments'
import { estadoCuentaService as estadoService } from '@/services/estadoCuentaService'
import { useContractStore } from './contract.store'

interface PaymentsState {
  isLoaded: boolean
  isLoading: boolean
  folioLoaded: string | null
  paymentPending: Movimiento[]
  paymentRealized: Movimiento[]
}

let pending: Promise<void> | null = null

export const usePaymentsStore = defineStore('payments', {
  state: (): PaymentsState => ({
    isLoading: false,
    isLoaded: false,
    folioLoaded: null,
    paymentPending: [],
    paymentRealized: [],
  }),
  getters: {
    totalPeriodos(state): number {
      const periodos = new Set(state.paymentRealized.map((m) => m.numeroPeriodo))
      return periodos.size
    },
  },
  actions: {
    load(force = false) {
      const currentFolio = useContractStore().currentFolio

      if (currentFolio === this.folioLoaded) return
      if (pending) return pending
      if (this.isLoaded && !force) return Promise.resolve()

      this.isLoading = true
      pending = this.getMovementsByFolio(currentFolio)
        .then(() => {
          this.isLoaded = true
        })
        .finally(() => {
          this.isLoading = false
          pending = null
        })
      return pending
    },
    async getMovementsByFolio(newFolio: string | null) {
      if (!newFolio) throw new Error('Folio not provided')

      const responseRealizados = await estadoService.getPagosRealizadosByFolio(newFolio)
      const responsePendientes = await estadoService.getPagosPendientesByFolio(newFolio)

      this.folioLoaded = newFolio
      this.paymentPending = responsePendientes.data.movimientos
      this.paymentRealized = responseRealizados.data.movimientos.reverse()
    },
    reset() {
      this.$reset()
      pending = null
    },
  },
})
