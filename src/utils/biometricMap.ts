import type { BiometricKind } from '@/native/biometric.native'
import { BiometryType } from '@capgo/capacitor-native-biometric'
import { FingerprintPattern, ScanFace } from 'lucide-vue-next'

export const biometricMap: Record<BiometricKind, { icon: unknown; label: string }> = {
  face: {
    icon: ScanFace,
    label: 'Face ID',
  },
  fingerprint: {
    icon: FingerprintPattern,
    label: 'Huella dactilar',
  },
  other: {
    icon: FingerprintPattern,
    label: 'biometría',
  },
  none: {
    icon: null,
    label: 'Ninguno',
  },
}

export const kindByBiometryType: Record<BiometryType, BiometricKind> = {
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
