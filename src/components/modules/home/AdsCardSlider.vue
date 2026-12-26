<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import ad1 from '@/assets/images/ads/img_1.jpeg'
import ad2 from '@/assets/images/ads/img_2.jpeg'
import ad3 from '@/assets/images/ads/img_3.jpeg'
import ad4 from '@/assets/images/ads/img_4.jpeg'
import ad5 from '@/assets/images/ads/img_5.jpeg'

interface AdImage {
  src: string
  alt: string
}

const props = withDefaults(defineProps<{ images?: AdImage[] }>(), {
  images: () => [
    { src: ad1, alt: 'Anuncio 1' },
    { src: ad2, alt: 'Anuncio 2' },
    { src: ad3, alt: 'Anuncio 3' },
    { src: ad4, alt: 'Anuncio 4' },
    { src: ad5, alt: 'Anuncio 5' },
  ],
})

let scrollTimer: ReturnType<typeof setTimeout> | undefined
let autoAdvanceTimer: ReturnType<typeof setTimeout> | undefined
let isTouching = false

const carousel = ref<HTMLElement | null>(null)
const activeIndex = ref(0)

const slides = computed(() => {
  const images = props.images.map((image, index) => ({ image, index, clone: false }))
  if (images.length < 2) return images

  return [{ ...images[images.length - 1]!, clone: true }, ...images, { ...images[0]!, clone: true }]
})

function goToSlide(index: number) {
  const element = carousel.value
  if (!element?.clientWidth || props.images.length < 2) return

  resetAutoAdvance()
  const positions = [index + 1]
  if (index === 0) positions.push(props.images.length + 1)
  if (index === props.images.length - 1) positions.push(0)
  const currentPosition = element.scrollLeft / element.clientWidth
  const nearest = positions.reduce((best, position) =>
    Math.abs(position - currentPosition) < Math.abs(best - currentPosition) ? position : best,
  )
  element.scrollTo({ left: nearest * element.clientWidth })
}
function resetAutoAdvance() {
  clearTimeout(autoAdvanceTimer)
  if (!carousel.value || props.images.length < 2 || isTouching) return

  autoAdvanceTimer = setTimeout(() => {
    goToSlide((activeIndex.value + 1) % props.images.length)
  }, 5000)
}
function updateActiveSlide() {
  const element = carousel.value
  const count = props.images.length
  if (!element?.clientWidth || count < 2) return

  const position = Math.max(
    0,
    Math.min(Math.round(element.scrollLeft / element.clientWidth), count + 1),
  )
  activeIndex.value = (position + count - 1) % count
  resetAutoAdvance()

  clearTimeout(scrollTimer)
  scrollTimer = setTimeout(() => {
    if (isTouching) return
    const lastCloneOffset = (count + 1) * element.clientWidth
    if (element.scrollLeft <= 1 || element.scrollLeft >= lastCloneOffset - 1) {
      element.scrollTo({
        left: (element.scrollLeft <= 1 ? count : 1) * element.clientWidth,
        behavior: 'instant',
      })
    }
  }, 150)
}
function startTouch() {
  isTouching = true
  clearTimeout(autoAdvanceTimer)
}
function endTouch() {
  isTouching = false
  updateActiveSlide()
}

watch(
  [() => props.images, carousel],
  () => {
    clearTimeout(scrollTimer)
    isTouching = false
    activeIndex.value = 0
    const element = carousel.value
    element?.scrollTo({
      left: props.images.length > 1 ? element.clientWidth : 0,
      behavior: 'instant',
    })
    resetAutoAdvance()
  },
  { flush: 'post', immediate: true },
)

onBeforeUnmount(() => {
  clearTimeout(scrollTimer)
  clearTimeout(autoAdvanceTimer)
})
</script>

<template>
  <section v-if="images.length" aria-label="Anuncios" aria-roledescription="carrusel">
    <div class="relative mx-auto max-w-lg">
      <div
        ref="carousel"
        class="ads-carousel flex snap-x snap-mandatory overflow-x-auto rounded-2xl bg-surface-muted"
        data-horizontal-gesture
        @scroll="updateActiveSlide"
        @touchstart.passive="startTouch"
        @touchend.passive="endTouch"
        @touchcancel.passive="endTouch"
      >
        <div
          v-for="(slide, position) in slides"
          :key="position"
          class="aspect-video w-full shrink-0 snap-start"
          role="group"
          aria-roledescription="diapositiva"
          :aria-label="`${slide.index + 1} de ${images.length}`"
          :aria-hidden="slide.clone ? 'true' : undefined"
        >
          <img :src="slide.image.src" :alt="slide.image.alt" class="h-full w-full object-cover" />
        </div>
      </div>

      <div
        v-if="images.length > 1"
        class="absolute bottom-2 left-1/2 z-10 flex -translate-x-1/2 rounded-full bg-black/80"
        aria-label="Seleccionar anuncio"
        data-horizontal-gesture
      >
        <button
          v-for="(_, index) in images"
          :key="index"
          type="button"
          class="flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white"
          :aria-label="`Ir al anuncio ${index + 1}`"
          :aria-current="activeIndex === index ? 'true' : undefined"
          @click="goToSlide(index)"
        >
          <span
            class="h-2.5 rounded-full motion-safe:transition-all"
            :class="activeIndex === index ? 'w-5 bg-white' : 'w-2.5 bg-white/70'"
            aria-hidden="true"
          ></span>
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ads-carousel {
  scroll-behavior: smooth;
  scrollbar-width: none;
}

.ads-carousel::-webkit-scrollbar {
  display: none;
}

@media (prefers-reduced-motion: reduce) {
  .ads-carousel {
    scroll-behavior: auto;
  }
}
</style>
