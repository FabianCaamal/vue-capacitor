import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: 'com.autofinanciamiento.app',
  appName: 'Hyundai-contigo',
  webDir: 'dist',
  plugins: {
    SplashScreen: {
      launchShowDuration: 10_000,
      launchAutoHide: false,
      backgroundColor: '#003366',
      showSpinner: false,
    },
  },
}

export default config
