import { Clipboard } from '@capacitor/clipboard'
import { Capacitor } from '@capacitor/core'

export const clipboardService = {
  writeToClipboard: async (text: string) => {
    try {
      if (Capacitor.isNativePlatform()) {
        await Clipboard.write({
          string: text,
        })
        return
      }

      await navigator.clipboard.writeText(text)
    } catch (error) {
      console.error('Failed to write to clipboard:', error)
    }
  },
  checkClipboard: async () => {
    if (Capacitor.isNativePlatform()) {
      const { type, value } = await Clipboard.read()
      console.log(`Got ${type} from clipboard: ${value}`)
      return
    }

    const text = await navigator.clipboard.readText()
    console.log(`Got text from clipboard: ${text}`)
    return
  },
}
