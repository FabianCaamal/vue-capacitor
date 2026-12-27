import { beforeEach, describe, expect, it, vi } from 'vitest'

const mocks = vi.hoisted(() => ({
  platform: 'android',
  openUrl: vi.fn(),
}))

vi.mock('@capacitor/core', () => ({
  Capacitor: { getPlatform: () => mocks.platform },
}))
vi.mock('@capacitor/app-launcher', () => ({
  AppLauncher: { openUrl: mocks.openUrl },
}))

import { mapsService } from '../maps.native'

const place = ['Agencia del Valle', 'Av. Reforma 123'] as const

describe('mapsService', () => {
  beforeEach(() => {
    vi.resetAllMocks()
    mocks.platform = 'android'
    mocks.openUrl.mockResolvedValue({ value: true })
  })

  it('uses the Android geo URI', async () => {
    await mapsService.openEventLocation(...place)
    expect(mocks.openUrl).toHaveBeenCalledWith({
      url: 'geo:0,0?q=Agencia%20del%20Valle%2C%20Av.%20Reforma%20123',
    })
  })

  it('uses Apple Maps on iOS', async () => {
    mocks.platform = 'ios'
    await mapsService.openEventLocation(...place)
    expect(mocks.openUrl).toHaveBeenCalledWith({
      url: 'maps://?q=Agencia%20del%20Valle%2C%20Av.%20Reforma%20123',
    })
  })

  it('falls back to the Google Maps web URL if the native app cannot open the URI', async () => {
    mocks.openUrl.mockRejectedValueOnce(new Error('No maps app')).mockResolvedValueOnce({ value: true })
    await mapsService.openEventLocation(...place)
    expect(mocks.openUrl).toHaveBeenNthCalledWith(2, {
      url: 'https://www.google.com/maps/search/?api=1&query=Agencia%20del%20Valle%2C%20Av.%20Reforma%20123',
    })
  })

  it('throws if neither native maps nor the web fallback can open', async () => {
    mocks.openUrl.mockRejectedValue(new Error('Cannot open URL'))
    await expect(mapsService.openEventLocation(...place)).rejects.toThrow(
      'No se pudo abrir la ubicación en una aplicación de mapas.',
    )
  })
})
