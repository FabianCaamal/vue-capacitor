import { defineStore } from 'pinia'

export const REGISTER_STEPS = {
  VALIDATE: 1,
  COMPLETE: 2,
} as const

export const useRegisterStore = defineStore('register', {
  state: () => ({
    currentStep: REGISTER_STEPS.VALIDATE as (typeof REGISTER_STEPS)[keyof typeof REGISTER_STEPS],
    // captchaToken: '',
    folioContrato: '',
    curp: '',
  }),
  actions: {
    async validateContract() {
      this.currentStep = REGISTER_STEPS.COMPLETE
    },
  },
})
