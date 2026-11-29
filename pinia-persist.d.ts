import 'pinia-plugin-persistedstate'

interface TurnstileApi {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string
      size: 'flexible'
      callback: (token: string) => void
      'expired-callback': () => void
      'error-callback': (code: string) => void
    },
  ) => string
  reset: (widgetId: string) => void
  remove: (widgetId: string) => void
}

declare global {
  interface Window {
    turnstile?: TurnstileApi
  }
}
