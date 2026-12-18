import { defineStore } from 'pinia'
import type { Movimiento } from '@/models/Payments'
import { estadoCuentaService as estadoService } from '@/services/estadoCuentaService'
import { useContractStore } from './contract.store'

export type PaymentTab = 'realizados' | 'pendientes'

export interface PaymentDetailItem {
  label: string
  fecha: string
  monto: number
  classTxt: string
}

interface PaymentsState {
  isLoaded: boolean
  isLoading: boolean
  folioLoaded: string | null
  totalPlan: number
  paymentPending: Movimiento[]
  paymentRealized: Movimiento[]
  activeTab: PaymentTab
}

let pending: Promise<void> | null = null

export const usePaymentsStore = defineStore('payments', {
  state: (): PaymentsState => ({
    isLoading: false,
    isLoaded: false,
    folioLoaded: null,
    paymentPending: [],
    paymentRealized: [],
    totalPlan: 0,
    activeTab: 'realizados',
  }),
  getters: {
    totalPlanesPagados(state): number {
      return new Set(state.paymentRealized.map((m) => m.numeroPeriodo)).size
    },
    realizedItems(state): PaymentDetailItem[] {
      return state.paymentRealized.map((m) => ({
        label: m.conceptoMovimiento,
        fecha: m.fechaMovimiento,
        monto: m.pagos,
        classTxt: 'text-green-600',
      }))
    },
    pendingItems(state): PaymentDetailItem[] {
      return state.paymentPending.map((m) => ({
        label: `Mensualidad ${m.numeroPeriodo}`,
        fecha: m.fechaMovimiento,
        monto: m.cargosCuota,
        classTxt: 'text-green-600',
      }))
    },
  },
  actions: {
    setTab(tab: PaymentTab) {
      this.activeTab = tab
    },
    load(force = false) {
      const contratoStore = useContractStore()
      const currentFolio = contratoStore.currentFolio

      if (!force && currentFolio === this.folioLoaded) return Promise.resolve()
      if (pending) return pending
      if (this.isLoaded && !force && currentFolio === this.folioLoaded) return Promise.resolve()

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

      const [responseRealizados, responsePendientes] = await Promise.all([
        estadoService.getPagosRealizadosByFolio(newFolio),
        estadoService.getPagosPendientesByFolio(newFolio),
      ])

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
