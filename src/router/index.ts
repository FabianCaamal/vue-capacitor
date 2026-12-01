import { createRouter, createWebHistory } from 'vue-router'
import { routes } from './routes'
import { routesNames } from './routesNames'
import { useAuthStore } from '@/stores/auth.store'
import { usePreferencesStore } from '@/stores/preferences.store'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

router.beforeEach((to) => {
  const authStore = useAuthStore()
  const preferences = usePreferencesStore()
  const isAuthRoute = to.matched.some((record) => record.meta.isAuthSection)

  const hasSavedUser = !!authStore.username

  if (!authStore.isAuthenticated && !isAuthRoute) {
    if (!hasSavedUser) return { name: routesNames.login }
    return { name: preferences.biometricEnabled ? routesNames.loginBiometric : routesNames.loginPassword }
  }

  if (
    !authStore.isAuthenticated &&
    !hasSavedUser &&
    (to.name === routesNames.loginBiometric || to.name === routesNames.loginPassword)
  ) {
    return { name: routesNames.login }
  }

  if (authStore.isAuthenticated && isAuthRoute) {
    return { name: routesNames.home }
  }
})

export default router
