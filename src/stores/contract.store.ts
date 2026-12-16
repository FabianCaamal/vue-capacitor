import { defineStore } from 'pinia'
import type { Contrato } from '@/models/HomeResponse'
import { homeService } from '@/services/homeService'
import carImage from '@/assets/images/car.png'

interface ContractState {
  customerName: string
  contractList: Contrato[]
  isLoading: boolean
  isLoaded: boolean
  contractIndex: number
}

let pending: Promise<void> | null = null

export const useContractStore = defineStore('contract', {
  state: (): ContractState => ({
    isLoading: false,
    isLoaded: false,
    customerName: '',
    contractList: [],
    contractIndex: 0,
  }),
  getters: {
    carImage: () => carImage,
    currentFolio: ({ contractList, contractIndex }) => {
      return contractList[contractIndex]?.folioContrato || null
    },
    contractFolioList: ({ contractList }) => {
      return contractList.map((x, index) => ({
        index,
        folio: x.folioContrato,
      }))
    },
    contract: ({ contractList, contractIndex }) => {
      return contractList[contractIndex] || null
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
    selectFolio(folio: string) {
      const index = this.contractList.findIndex((x) => x.folioContrato === folio)
      if (index !== -1) {
        this.contractIndex = index
      }
    },
    reset() {
      this.$reset()
      pending = null
    },
  },
})
