import { defineStore } from 'pinia'
import { useContractStore } from '@/stores/contract.store'
import type { AccountStatement } from '@/models/AccountStatement'
import { estadoCuentaService } from '@/services/estadoCuentaService'

interface AccountStatementState {
  folioLoaded: string
  isLoading: boolean
  isLoaded: boolean
  accountMovements: AccountStatement | null
}

let pending: { folio: string; promise: Promise<void> } | null = null

export const useAccountStatementStore = defineStore('accountStatement', {
  state: (): AccountStatementState => ({
    folioLoaded: '',
    accountMovements: null,
    isLoading: false,
    isLoaded: false,
  }),
  getters: {
    summary({ accountMovements }) {
      return {
        saldoActual: accountMovements?.resumen.saldoTotal ?? 0,
        totalPagado: (accountMovements?.resumen.pagosRealizados ?? 0) * -1,
        totalPlan: accountMovements?.plan.plazo ?? 0,
        mensualidadesTotales: accountMovements?.resumen.mensualidadesTotales ?? 0,
      }
    },
    progressPago({ accountMovements }): number {
      return Math.round(accountMovements?.resumen.porcentajePago ?? 0)
    },
    progressPercent({ accountMovements }): number {
      return Math.round(accountMovements?.resumen.porcentajePagoAlCorte ?? 0)
    },
    contratoData({ accountMovements: data }) {
      return [
        { title: 'Contrato', value: data?.folioContrato },
        { title: 'Grupo', value: data?.grupo },
        { title: 'Estatus', value: data?.integrante },
        { title: 'Situación', status: data?.situacionContrato },
        { title: 'Plan', value: data?.plan?.nombrePlan },
        { title: 'Plazo', value: data?.plan?.plazo },
        { title: 'Distribuidor', value: data?.distribuidora },
      ]
    },
    movementList({ accountMovements }) {
      const data = accountMovements?.resumen
      return [
        {
          title: 'Mensualidades',
          after: data?.mensualidadesAlCorte ?? 0,
          afterClass: 'font-bold!',
        },
        {
          title: 'Pagos realizados',
          after: data?.pagosRealizados ?? 0,
          afterClass: 'text-red-500 font-bold!',
        },
        {
          title: 'Saldo al corte',
          after: data?.saldoAlCorte ?? 0,
          afterClass: 'font-bold!',
        },
        {
          title: 'Saldo por vencer',
          after: data?.saldoPorVencer ?? 0,
          afterClass: 'font-bold!',
        },
        {
          title: 'Saldo total al corte',
          after: data?.saldoTotal ?? 0,
          afterClass: 'font-bold!',
        },
        {
          title: 'Intereses moratorios',
          after: data?.interesesMoratorios ?? 0,
          afterClass: 'font-bold!',
        },
        {
          title: 'Saldo total',
          after: data?.importeTotal ?? 0,
          afterClass: 'font-bold!',
        },
      ]
    },
  },
  actions: {
    load(force = false) {
      const contratoStore = useContractStore()
      const folio = contratoStore.currentFolio

      if (!folio) return Promise.resolve()
      if (pending?.folio === folio) return pending.promise
      if (this.isLoaded && this.folioLoaded === folio && !force) return Promise.resolve()

      if (this.folioLoaded !== folio) {
        this.accountMovements = null
        this.isLoaded = false
      }

      this.isLoading = true

      const promise = estadoCuentaService
        .getByFolio(folio)
        .then((response) => {
          if (pending?.promise !== promise || contratoStore.currentFolio !== folio) return

          this.accountMovements = response.data
          this.folioLoaded = folio
          this.isLoaded = true
        })
        .finally(() => {
          if (pending?.promise === promise) {
            this.isLoading = false
            pending = null
          }
        })

      pending = { folio, promise }
      return promise
    },
    reset() {
      this.$reset()
      pending = null
    },
  },
})
