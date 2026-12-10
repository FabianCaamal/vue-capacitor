/// <reference types="vite/client" />

declare const __APP_VERSION__: string

interface ImportMetaEnv {
  readonly VITE_PREFIX: string
  readonly VITE_PRODUCTION: 'true' | 'false'

  readonly VITE_BASE_API: string
  readonly VITE_USE_MOCKS?: 'true' | 'false'
  readonly VITE_MOCK_ERROR?: string
  readonly VITE_PERSIST: 'true' | 'false'
  readonly VITE_TURNSTILE_SITE_KEY?: string
}
