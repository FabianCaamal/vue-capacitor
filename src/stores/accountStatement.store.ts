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

let pending: Promise<void> | null = null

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
        totalPagado: (accountMovements?.resumen.pagosRealizados ?? 0) * -1,
        totalPlan: accountMovements?.plan.plazo ?? 0,
      }
    },
    progressPercent(): number {
      const summary = this.summary
      return Math.round((summary.totalPagado / summary.totalPlan) * 100)
    },
    contratoData({ accountMovements: data }) {
      return [
        { title: 'Contrato', value: data?.folioContrato },
        { title: 'Grupo', value: data?.grupo },
        { title: 'Integrantes', value: data?.integrante },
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
          after: data?.mensualidades ?? 0,
        },
        {
          title: 'Pagos realizados',
          after: `- ${data?.pagosRealizados ?? 0}`,
          afterClass: 'text-red-500',
        },
        {
          title: 'Saldo al corte',
          after: data?.saldoAlCorte ?? 0,
          afterClass: 'font-bold!',
        },
        {
          title: 'Saldo por vencer',
          after: data?.saldoPorVencer ?? 0,
          afterClass: 'font-bold',
        },
        {
          title: 'Saldo total',
          after: data?.saldoTotal ?? 0,
          afterClass: 'font-bold',
        },
      ]
    },
  },
  actions: {
    load(force = false) {
      if (pending) return pending
      if (this.isLoaded && !force) return Promise.resolve()

      this.isLoading = true

      const contratoStore = useContractStore()

      pending = estadoCuentaService
        .getByFolio(contratoStore.currentFolio!)
        .then((response) => {
          this.accountMovements = response.data
          this.isLoaded = true
        })
        .finally(() => {
          this.isLoading = false
          pending = null
        })
      return pending
    },
    reset() {
      this.$reset()
      pending = null
    },
  },
})
