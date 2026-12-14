import { authService } from '@/services/authService'
import { defineStore } from 'pinia'

export const RECOVERY_PASS_STEPS = {
  REQUEST: 1,
  VERIFY: 2,
  RESET: 3,
} as const

type RecoveryPassStep = (typeof RECOVERY_PASS_STEPS)[keyof typeof RECOVERY_PASS_STEPS]

export const useRecoveryPassStore = defineStore('recoveryPass', {
  state: () => ({
    currentStep: RECOVERY_PASS_STEPS.REQUEST as RecoveryPassStep,
    expiration2FAInSeconds: 0,
    idRecuperacion: '',
    recoveryToken: '',
  }),
  actions: {
    goToRequestStep() {
      this.$reset()
    },
    async get2FA(username: string, captcha: string) {
      const { data } = await authService.passwordForget(username, captcha)

      this.expiration2FAInSeconds = data.expiresIn
      this.idRecuperacion = data.idRecuperacion

      this.currentStep = RECOVERY_PASS_STEPS.VERIFY
    },
    async verify2FA(code: string) {
      const { data } = await authService.passwordVerify({
        idRecuperacion: this.idRecuperacion,
        codigo: code,
      })

      this.recoveryToken = data.recoveryToken
      this.currentStep = RECOVERY_PASS_STEPS.RESET
    },
    resetPassword(newPassword: string) {
      return authService.passwordReset({
        recoveryToken: this.recoveryToken,
        newPassword,
      })
    },
  },
})
