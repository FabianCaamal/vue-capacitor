import { defineStore } from 'pinia'

export const REGISTER_STEPS = {
  VALIDATE: 1,
  VERIFY: 2,
  REGISTER: 3,
} as const

export const useRegisterStore = defineStore('register', {
  state: () => ({
    currentStep: REGISTER_STEPS.VALIDATE as (typeof REGISTER_STEPS)[keyof typeof REGISTER_STEPS],
    // captchaToken: '',
    folioContrato: '',
    curp: '',
    expiration2FA: 0,
  }),
  actions: {
    async validateContract() {
      this.currentStep = REGISTER_STEPS.VERIFY
      this.expiration2FA = 300 * 100 // 5 minutes in milliseconds
    },
    async verify2FA() {
      // Implement 2FA validation logic here
      this.currentStep = REGISTER_STEPS.REGISTER
    },
  },
})
