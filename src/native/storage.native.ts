import { SecureStorage } from '@aparajita/capacitor-secure-storage'

export class PreferenceNative {
  constructor(private readonly key: string) {}

  async get(): Promise<string | null> {
    const res = await SecureStorage.get(this.key)
    return res ? res.toLocaleString() : null
  }

  async set(value: string): Promise<void> {
    await SecureStorage.set(this.key, value)
  }

  async remove(): Promise<void> {
    await SecureStorage.remove(this.key)
  }
}
