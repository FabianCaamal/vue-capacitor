import { Capacitor } from '@capacitor/core'
import { BiometryType, NativeBiometric } from '@capgo/capacitor-native-biometric'

export type BiometricKind = 'face' | 'fingerprint' | 'other' | 'none'

const kindByBiometryType: Record<BiometryType, BiometricKind> = {
  [BiometryType.NONE]: 'none',
  [BiometryType.FACE_ID]: 'face',
  [BiometryType.FACE_AUTHENTICATION]: 'face',
  [BiometryType.TOUCH_ID]: 'fingerprint',
  [BiometryType.FINGERPRINT]: 'fingerprint',
  // Android con varios sensores, iris o solo PIN/patrón del dispositivo
  [BiometryType.IRIS_AUTHENTICATION]: 'other',
  [BiometryType.MULTIPLE]: 'other',
  [BiometryType.DEVICE_CREDENTIAL]: 'other',
}

export const biometricService = {
  // Tipo de biometría del dispositivo; solo para mostrar en la UI, la disponibilidad se decide con isAvailable()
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
