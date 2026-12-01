import { defineStore } from 'pinia'

export type PageTransition = 'slide' | 'fade' | 'zoom'

interface PreferencesState {
  theme: 'light' | 'dark' | 'system'
  language: string
  onboardingCompleted: boolean
  pageTransition: PageTransition
  biometricEnabled: boolean
  biometricAvailable: boolean
}

export const usePreferencesStore = defineStore('preferences', {
  state: (): PreferencesState => ({
    theme: 'system',
    language: 'es',
    onboardingCompleted: false,
    pageTransition: 'zoom',
    biometricEnabled: false,
    biometricAvailable: false,
  }),
  persist: true,
  actions: {
    setTheme(theme: PreferencesState['theme']) {
      this.theme = theme
    },
    setPageTransition(pageTransition: PageTransition) {
      this.pageTransition = pageTransition
    },
    setBiometricEnabled(enabled: boolean) {
      this.biometricEnabled = enabled
    },
    completeOnboarding() {
      this.onboardingCompleted = true
    },
  },
})
