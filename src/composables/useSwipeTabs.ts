import { useRoute, useRouter } from 'vue-router'
import type { AppTab } from '@/models/AppTab'

const SWIPE_MIN_DISTANCE = 60
const SWIPE_MAX_DURATION = 600

// Evita capturar gestos que pertenecen a inputs o a contenido con scroll horizontal
function isHorizontalGestureTarget(target: EventTarget | null) {
  let el = target instanceof HTMLElement ? target : null
  while (el) {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName)) return true
    if (el.hasAttribute('data-horizontal-gesture')) return true
    if (el.scrollWidth > el.clientWidth && getComputedStyle(el).overflowX !== 'visible') {
      return true
    }
    el = el.parentElement
  }
  return false
}

export function useSwipeTabs(tabs: AppTab[]) {
  const route = useRoute()
  const router = useRouter()

  let touchStart: { x: number; y: number; time: number } | null = null

  function onTouchStart(e: TouchEvent) {
    const touch = e.touches[0]
    touchStart =
      e.touches.length === 1 && touch && !isHorizontalGestureTarget(e.target)
        ? { x: touch.clientX, y: touch.clientY, time: Date.now() }
        : null
  }

  function onTouchEnd(e: TouchEvent) {
    const start = touchStart
    const touch = e.changedTouches[0]
    touchStart = null
    if (!start || !touch) return

    const dx = touch.clientX - start.x
    const dy = touch.clientY - start.y
    if (Date.now() - start.time > SWIPE_MAX_DURATION) return
    if (Math.abs(dx) < SWIPE_MIN_DISTANCE || Math.abs(dx) < Math.abs(dy) * 1.5) return

    const currentIndex = tabs.findIndex((t) => t.name === route.name)
    const next = tabs[currentIndex + (dx < 0 ? 1 : -1)]
    if (currentIndex !== -1 && next) router.push({ name: next.name })
  }

  function onTouchCancel() {
    touchStart = null
  }

  return { onTouchStart, onTouchEnd, onTouchCancel }
}
