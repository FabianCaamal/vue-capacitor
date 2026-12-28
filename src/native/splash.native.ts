import { awaitFunction } from '@/helpers/awaitFunction'
import { Capacitor } from '@capacitor/core'
import { SplashScreen } from '@capacitor/splash-screen'

export const splashService = {
  async hide(): Promise<void> {
    if (!Capacitor.isNativePlatform()) return

    await awaitFunction(1_000)

    await SplashScreen.hide({
      fadeOutDuration: 300,
    })
  },
}
