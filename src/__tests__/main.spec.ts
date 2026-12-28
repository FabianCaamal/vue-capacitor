import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const mocks = vi.hoisted(() => ({
  isNativePlatform: vi.fn(),
  hide: vi.fn(),
  enablePrivacy: vi.fn(),
  isReady: vi.fn(),
  mount: vi.fn(),
  use: vi.fn(),
}))

vi.mock('@capacitor/core', () => ({ Capacitor: { isNativePlatform: mocks.isNativePlatform } }))
vi.mock('@capacitor/splash-screen', () => ({ SplashScreen: { hide: mocks.hide } }))
vi.mock('vue', () => ({ createApp: () => ({ use: mocks.use, mount: mocks.mount }) }))
vi.mock('pinia', () => ({ createPinia: () => ({ use: vi.fn() }) }))
vi.mock('pinia-plugin-persistedstate', () => ({ default: {} }))
vi.mock('../native/privacy.native', () => ({ privacyService: { enable: mocks.enablePrivacy } }))
vi.mock('../services/api.instance', () => ({ setSessionExpiredHandler: vi.fn() }))
vi.mock('../stores/auth.store', () => ({ useAuthStore: vi.fn() }))
vi.mock('../router', () => ({ default: { isReady: mocks.isReady } }))
vi.mock('../App.vue', () => ({ default: {} }))

beforeEach(() => {
  vi.resetModules()
  vi.resetAllMocks()
  vi.useFakeTimers()
  mocks.isNativePlatform.mockReturnValue(true)
  mocks.enablePrivacy.mockResolvedValue(undefined)
  mocks.isReady.mockResolvedValue(undefined)
  mocks.hide.mockResolvedValue(undefined)
})

afterEach(() => {
  vi.useRealTimers()
})

describe('startup splash', () => {
  it('mounts the app immediately but keeps the native splash for at least three seconds', async () => {
    await import('../main')
    await vi.advanceTimersByTimeAsync(2_999)

    expect(mocks.mount).toHaveBeenCalledWith('#app')
    expect(mocks.hide).not.toHaveBeenCalled()

    await vi.advanceTimersByTimeAsync(1)
    expect(mocks.hide).toHaveBeenCalledOnce()
  })

  it('waits for the app to be ready when startup takes longer than three seconds', async () => {
    let resolveRouter!: () => void
    mocks.isReady.mockReturnValue(new Promise<void>((resolve) => (resolveRouter = resolve)))

    await import('../main')
    await vi.advanceTimersByTimeAsync(5_000)
    expect(mocks.mount).not.toHaveBeenCalled()
    expect(mocks.hide).not.toHaveBeenCalled()

    resolveRouter()
    await vi.advanceTimersByTimeAsync(0)
    expect(mocks.mount).toHaveBeenCalledWith('#app')
    expect(mocks.hide).toHaveBeenCalledOnce()
  })

  it('does not delay startup in a browser', async () => {
    mocks.isNativePlatform.mockReturnValue(false)

    await import('../main')
    await vi.advanceTimersByTimeAsync(0)

    expect(mocks.mount).toHaveBeenCalledWith('#app')
    expect(mocks.hide).not.toHaveBeenCalled()
    expect(vi.getTimerCount()).toBe(0)
  })
})
