<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { kPage, kNavbar, kTabbar, kTabbarLink, kToolbarPane } from 'konsta/vue'
import { House, CreditCard, FileText, Settings } from 'lucide-vue-next'
import { routesNames } from '@/router/routesNames'
import { usePageTransition, type TransitionDirection } from '@/composables/usePageTransition'

const route = useRoute()
const router = useRouter()

const tabs = [
  { name: routesNames.home, hideHeader: true, label: 'Inicio', icon: House },
  { name: routesNames.myPayments, label: 'Mis pagos', icon: CreditCard },
  { name: routesNames.accountStatus, label: 'Estado', icon: FileText },
  { name: routesNames.settings, label: 'Ajustes', icon: Settings },
]

const tabSelected = computed(() => {
  return tabs.find((t) => t.name === route.name)
})

const { transitionName } = usePageTransition()
const direction = ref<TransitionDirection>('forward')
const tabTransitionName = computed(() => transitionName(direction.value))

// Se ejecuta antes del render para que la dirección esté lista cuando inicie la transición
watch(
  () => route.name,
  (to, from) => {
    const toIndex = tabs.findIndex((t) => t.name === to)
    const fromIndex = tabs.findIndex((t) => t.name === from)
    if (toIndex === -1 || fromIndex === -1) return
    direction.value = toIndex > fromIndex ? 'forward' : 'back'
  },
  { flush: 'pre' },
)

const SWIPE_MIN_DISTANCE = 60
const SWIPE_MAX_DURATION = 600

let touchStart: { x: number; y: number; time: number } | null = null

// Evita capturar gestos que pertenecen a inputs o a contenido con scroll horizontal
function isHorizontalGestureTarget(target: EventTarget | null) {
  let el = target instanceof HTMLElement ? target : null
  while (el) {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName)) return true
    if (el.scrollWidth > el.clientWidth && getComputedStyle(el).overflowX !== 'visible') {
      return true
    }
    el = el.parentElement
  }
  return false
}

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
</script>

<template>
  <kPage
    class="p-safe-24"
    @touchstart.passive="onTouchStart"
    @touchend.passive="onTouchEnd"
    @touchcancel.passive="touchStart = null"
  >
    <kNavbar v-if="!tabSelected?.hideHeader" :title="tabSelected?.label" />

    <kTabbar labels icons class="fixed bottom-0 left-0">
      <kToolbarPane>
        <template v-for="tab in tabs" :key="tab.name">
          <kTabbarLink
            :active="route.name === tab.name"
            :label="tab.label"
            class="max-w-96!"
            @click="router.push({ name: tab.name })"
          >
            <template #icon>
              <component :is="tab.icon" />
            </template>
          </kTabbarLink>
        </template>
      </kToolbarPane>
    </kTabbar>

    <div class="relative mb-safe-23! overflow-x-clip">
      <RouterView v-slot="{ Component }">
        <Transition
          :name="tabTransitionName"
          :leave-active-class="`${tabTransitionName}-leave-active pt-leave-absolute`"
        >
          <component :is="Component" :key="route.name" />
        </Transition>
      </RouterView>
    </div>
  </kPage>
</template>
