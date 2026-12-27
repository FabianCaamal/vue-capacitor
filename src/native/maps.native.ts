import { AppLauncher } from '@capacitor/app-launcher'
import { Capacitor } from '@capacitor/core'
import { getEventMapsUrl, getEventNativeMapsUrl } from '@/helpers/eventFunctions'

export const mapsService = {
  async openEventLocation(razonSocial: string, address: string) {
    const nativeUrl = getEventNativeMapsUrl(
      razonSocial,
      address,
      Capacitor.getPlatform() === 'ios' ? 'ios' : 'android',
    )

    try {
      await AppLauncher.openUrl({ url: nativeUrl })
    } catch (nativeError) {
      try {
        await AppLauncher.openUrl({ url: getEventMapsUrl(razonSocial, address) })
      } catch (fallbackError) {
        throw new AggregateError(
          [nativeError, fallbackError],
          'No se pudo abrir la ubicación en una aplicación de mapas.',
        )
      }
    }
  },
}
