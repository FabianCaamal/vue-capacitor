import { defineStore } from 'pinia'
import { contractService } from '@/services/contractService'
import type { Contract } from '@/models/Contract'

interface ContractState {
  customerName: string
  contract: Contract
  isLoading: boolean
  isLoaded: boolean
}

let pending: Promise<void> | null = null

export const useContractStore = defineStore('contract', {
  state: (): ContractState => ({
    customerName: '',
    contract: {
      balance: '',
      number: '',
      status: '',
      nextPayment: '',
      paymentAmount: '',
    },
    isLoading: false,
    isLoaded: false,
  }),
  actions: {
    // Reutiliza la petición en curso y no vuelve a consultar si ya hay datos (salvo force)
    load(force = false) {
      if (pending) return pending
      if (this.isLoaded && !force) return Promise.resolve()

      this.isLoading = true
      pending = contractService
        .getContract()
        .then((response) => {
          this.customerName = response.customerName
          this.contract = response.contract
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
