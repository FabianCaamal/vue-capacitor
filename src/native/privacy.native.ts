import { Capacitor } from '@capacitor/core'
import { PrivacyScreen } from '@capacitor/privacy-screen'

export const privacyService = {
  // En Android aplica FLAG_SECURE: bloquea capturas, grabación de pantalla y la vista previa en apps recientes
  async enable(): Promise<void> {
    if (Capacitor.getPlatform() === 'web') return

    await PrivacyScreen.enable({
      android: {
        preventScreenshots: true,
        privacyModeOnActivityHidden: 'none',
      },
      ios: {
        blurEffect: 'light',
      },
    })
  },
}
