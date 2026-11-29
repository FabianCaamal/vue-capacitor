<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'

const MAX_IMAGES = 71
const PIXELS_PER_FRAME = 8

const indexImage = ref(1)
const isDragging = ref(false)

let lastX = 0
let remainder = 0
let activePointerId: number | null = null

function imageUrl(n: number) {
  return `https://imgd.aeplcdn.com/1280x720/bw/360/royalenfield/1959/closed-door/${n}.jpg?wm=3&q=75&v=20260626033425`
}

function wrapIndex(n: number) {
  return ((((n - 1) % MAX_IMAGES) + MAX_IMAGES) % MAX_IMAGES) + 1
}

const currentImage = computed(() => imageUrl(indexImage.value))

function preloadAround(center: number) {
  for (const offset of [-2, -1, 1, 2]) {
    const img = new Image()
    img.src = imageUrl(wrapIndex(center + offset))
  }
}

preloadAround(indexImage.value)

function applyDelta(dx: number) {
  remainder += dx
  const frames = Math.trunc(remainder / PIXELS_PER_FRAME)
  if (!frames) return

  remainder -= frames * PIXELS_PER_FRAME
  indexImage.value = wrapIndex(indexImage.value - frames)
  preloadAround(indexImage.value)
}

function bindWindowListeners() {
  window.addEventListener('pointermove', onPointerMove)
  window.addEventListener('pointerup', endDrag)
  window.addEventListener('pointercancel', endDrag)
}

function unbindWindowListeners() {
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerup', endDrag)
  window.removeEventListener('pointercancel', endDrag)
}

function onPointerDown(e: PointerEvent) {
  if (e.button !== 0 && e.pointerType === 'mouse') return

  const target = e.currentTarget as HTMLElement
  activePointerId = e.pointerId
  isDragging.value = true
  lastX = e.clientX
  remainder = 0
  bindWindowListeners()

  if (e.isTrusted) {
    target.setPointerCapture(e.pointerId)
  }
}

function onPointerMove(e: PointerEvent) {
  if (activePointerId !== e.pointerId || !isDragging.value) return
  applyDelta(e.clientX - lastX)
  lastX = e.clientX
}

function endDrag(e: PointerEvent) {
  if (activePointerId !== e.pointerId) return

  const target = e.currentTarget
  if (target instanceof HTMLElement && target.hasPointerCapture(e.pointerId)) {
    target.releasePointerCapture(e.pointerId)
  }

  unbindWindowListeners()
  activePointerId = null
  isDragging.value = false
  remainder = 0
}

onBeforeUnmount(() => {
  unbindWindowListeners()
  activePointerId = null
  isDragging.value = false
})
</script>

<template>
  <div>
    <div
      class="carousel-container"
      role="slider"
      tabindex="0"
      data-horizontal-gesture
      aria-label="Rotación 360 del vehículo"
      aria-valuemin="1"
      :aria-valuemax="MAX_IMAGES"
      :aria-valuenow="indexImage"
      :class="{ 'is-dragging': isDragging }"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="endDrag"
      @pointercancel="endDrag"
      @lostpointercapture="endDrag"
    >
      <img
        :src="currentImage"
        alt="Vista 360 del vehículo"
        draggable="false"
        @dragstart.prevent
      />
    </div>
  </div>
</template>

<style scoped>
.carousel-container {
  overflow: hidden;
  user-select: none;
  touch-action: none;
  cursor: grab;
  -webkit-user-select: none;
}

.carousel-container.is-dragging {
  cursor: grabbing;
}

.carousel-container img {
  display: block;
  width: 100%;
  height: auto;
  pointer-events: none;
}
</style>
