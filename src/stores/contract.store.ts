import { defineStore } from 'pinia'
import type { Contrato } from '@/models/HomeResponse'
import { homeService } from '@/services/homeService'
import carImage from '@/assets/images/car.png'

interface ContractState {
  customerName: string
  contractList: Contrato[]
  isLoading: boolean
  isLoaded: boolean
}

let pending: Promise<void> | null = null

export const useContractStore = defineStore('contract', {
  state: (): ContractState => ({
    isLoading: false,
    isLoaded: false,
    customerName: '',
    contractList: [],
  }),
  getters: {
    carImage: () => carImage,
    contract: (state) => {
      return state.contractList[0] || null
    },
  },
  actions: {
    load(force = false) {
      if (pending) return pending
      if (this.isLoaded && !force) return Promise.resolve()

      this.isLoading = true
      pending = homeService
        .get()
        .then(({ data }) => {
          this.customerName = data.nombreCliente
          this.contractList = data.contratos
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
