import { defineStore } from 'pinia'
import { accountStatementService } from '@/services/accountStatementService'
import type { AccountSummary, Movement } from '@/models/AccountStatement'

interface AccountStatementState {
  summary: AccountSummary
  movements: Movement[]
  isLoading: boolean
  isLoaded: boolean
}

let pending: Promise<void> | null = null

export const useAccountStatementStore = defineStore('accountStatement', {
  state: (): AccountStatementState => ({
    movements: [],
    isLoading: false,
    isLoaded: false,
    summary: {
      currency: '',
      progress: 0,
      currentBalance: '0',
      paidTotal: '0',
      planTotal: '0',
    },
  }),
  getters: {
    progressPercent({ summary }: AccountStatementState): number {
      return Math.round(summary.progress * 100)
    },
  },
  actions: {
    load(force = false) {
      if (pending) return pending
      if (this.isLoaded && !force) return Promise.resolve()

      this.isLoading = true
      pending = accountStatementService
        .getAccountStatement()
        .then((response) => {
          this.summary = response.summary
          this.movements = response.movements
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
