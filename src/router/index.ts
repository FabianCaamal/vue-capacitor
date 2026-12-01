import { createRouter, createWebHistory } from 'vue-router'
import { routes } from './routes'
import { routesNames } from './routesNames'
import { useAuthStore } from '@/stores/auth.store'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

router.beforeEach((to) => {
  const authStore = useAuthStore()
  const isAuthRoute = to.matched.some((record) => record.meta.isAuthSection)

  const hasSavedUser = !!authStore.username

  if (!authStore.isAuthenticated && !isAuthRoute) {
    return { name: hasSavedUser ? routesNames.loginBiometric : routesNames.login }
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
