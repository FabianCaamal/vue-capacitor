import { createRouter, createWebHistory } from 'vue-router'
import { routes } from './routes'
import { authMiddleware } from './middleware'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

// router.beforeEach(authMiddleware)

export default router
