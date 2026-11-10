import { Capacitor } from '@capacitor/core'
import { PrivacyScreen } from '@capacitor/privacy-screen'

export const privacyService = {
  // En Android aplica FLAG_SECURE: bloquea capturas, grabación de pantalla y la vista previa en apps recientes
  async enable(): Promise<void> {
    if (Capacitor.getPlatform() !== 'android') return

    await PrivacyScreen.enable({
      android: {
        preventScreenshots: true,
        // 'none' evita que el aviso de privacidad se superponga al diálogo biométrico
        privacyModeOnActivityHidden: 'none',
      },
    })
  },
}
