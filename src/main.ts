import { createApp } from 'vue'
import { createPinia } from 'pinia'
import persistedStatePlugin from 'pinia-plugin-persistedstate'
import { splashService } from './native/splash.native'
import { privacyService } from './native/privacy.native'
import { setSessionExpiredHandler } from './services/api.instance'
import { useAuthStore } from './stores/auth.store'
import { routesNames } from './router/routesNames'

import App from './App.vue'
import router from './router'
import './assets/styles/main.css'
import './assets/styles/components.scss'

async function bootstrap() {
  const app = createApp(App)

  const pinia = createPinia()
  pinia.use(persistedStatePlugin)

  app.use(pinia)
  setSessionExpiredHandler(() => {
    useAuthStore().expireSession()
    void router.replace({ name: routesNames.loginPassword, query: { expired: '1' } })
  })
  app.use(router)

  await privacyService.enable().catch(() => {})

  await router.isReady()
  app.mount('#app')

  await splashService.hide()
}

bootstrap()
