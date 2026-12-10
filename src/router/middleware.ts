import type { RouteLocationNormalizedGeneric } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store'
import { routesNames } from './routesNames'

export function authMiddleware(to: RouteLocationNormalizedGeneric) {
  const authStore = useAuthStore()
  const isAuthRoute = to.matched.some((record) => record.meta.isAuthSection)

  const hasSavedUser = !!authStore.username

  if (to.name === routesNames.loginBiometric) {
    return { name: hasSavedUser ? routesNames.loginPassword : routesNames.login }
  }

  if (!authStore.isAuthenticated && !isAuthRoute) {
    if (!hasSavedUser) return { name: routesNames.login }
    return { name: routesNames.loginPassword }
  }

  if (!authStore.isAuthenticated && !hasSavedUser && to.name === routesNames.loginPassword) {
    return { name: routesNames.login }
  }

  if (authStore.isAuthenticated && isAuthRoute) {
    return { name: routesNames.home }
  }
}
