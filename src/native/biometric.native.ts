import { Capacitor } from '@capacitor/core'
import { NativeBiometric } from '@capgo/capacitor-native-biometric'
import { kindByBiometryType } from '@/utils/biometricMap'

export type BiometricKind = 'face' | 'fingerprint' | 'other' | 'none'

export const biometricService = {
  async getKind(): Promise<BiometricKind> {
    if (!Capacitor.isNativePlatform()) return 'none'

    try {
      const { isAvailable, biometryType } = await NativeBiometric.isAvailable({ useFallback: true })
      return isAvailable ? (kindByBiometryType[biometryType] ?? 'other') : 'none'
    } catch {
      return 'none'
    }
  },

  async isAvailable(): Promise<boolean> {
    if (!Capacitor.isNativePlatform()) return false

    try {
      const { isAvailable } = await NativeBiometric.isAvailable({ useFallback: true })
      return isAvailable
    } catch {
      return false
    }
  },

  async verify(): Promise<boolean> {
    if (!(await this.isAvailable())) return false

    try {
      await NativeBiometric.verifyIdentity({
        reason: 'Confirma tu identidad para ingresar',
        title: 'Ingresar',
        useFallback: true,
      })
      return true
    } catch {
      return false
    }
  },
}
