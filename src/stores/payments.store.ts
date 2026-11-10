import { defineStore } from 'pinia'
import { paymentsService } from '@/services/paymentsService'
import type { Payment, PaymentsPlan } from '@/models/Payments'

interface PaymentsState {
  plan: PaymentsPlan
  year: number | null
  payments: Payment[]
  isLoading: boolean
  isLoaded: boolean
}

let pending: Promise<void> | null = null

export const usePaymentsStore = defineStore('payments', {
  state: (): PaymentsState => ({
    year: null,
    payments: [],
    isLoading: false,
    isLoaded: false,
    plan: {
      paid: 0,
      title: '',
      total: 0,
    },
  }),
  actions: {
    // Reutiliza la petición en curso y no vuelve a consultar si ya hay datos (salvo force)
    load(force = false) {
      if (pending) return pending
      if (this.isLoaded && !force) return Promise.resolve()

      this.isLoading = true
      pending = paymentsService
        .getPayments()
        .then((response) => {
          this.plan = response.plan
          this.year = response.year
          this.payments = response.payments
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
