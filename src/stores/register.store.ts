import { defineStore } from 'pinia'
import { authService } from '@/services/authService'

export const REGISTER_STEPS = {
  VALIDATE: 1,
  VERIFY: 2,
  REGISTER: 3,
} as const

type RegisterStep = (typeof REGISTER_STEPS)[keyof typeof REGISTER_STEPS]

export const useRegisterStore = defineStore('register', {
  state: () => ({
    currentStep: REGISTER_STEPS.VALIDATE as RegisterStep,
    curp: '',
    folioContrato: '',
    idVerification: '',
    registroToken: '',
    expiration2FAInSeconds: 0,
  }),
  actions: {
    goToValidateStep() {
      this.$reset() // Reset the store to its initial state
    },
    async validateContract(captcha: string) {
      const { data } = await authService.registerValidate({
        curp: this.curp,
        folioContrato: this.folioContrato,
        captcha,
      })

      this.expiration2FAInSeconds = data.expiresIn
      this.idVerification = data.idVerificacion

      this.currentStep = REGISTER_STEPS.VERIFY
    },
    async verify2FA(code: string) {
      const { data } = await authService.registerVerify({
        idVerificacion: this.idVerification,
        codigo: code,
      })

      this.registroToken = data.registroToken
      this.currentStep = REGISTER_STEPS.REGISTER
    },
    async register(username: string, password: string, captcha: string) {
      await authService.register({
        registroToken: this.registroToken,
        username,
        password,
        captcha,
      })

      // await authService.login({
      //   username,
      //   password,
      //   captcha,
      // })
      this.$reset()
    },
  },
})
