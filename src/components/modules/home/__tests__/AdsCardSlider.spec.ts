import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import AdsCardSlider from '../AdsCardSlider.vue'

const images = [
  { src: '/first.jpg', alt: 'Primer anuncio' },
  { src: '/second.jpg', alt: 'Segundo anuncio' },
  { src: '/third.jpg', alt: 'Tercer anuncio' },
]

describe('AdsCardSlider', () => {
  const originalScrollTo = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'scrollTo')

  beforeEach(() => {
    vi.useFakeTimers()
    Object.defineProperty(HTMLElement.prototype, 'scrollTo', {
      configurable: true,
      writable: true,
      value: vi.fn<typeof HTMLElement.prototype.scrollTo>(),
    })
    vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(300)
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
    if (originalScrollTo) {
      Object.defineProperty(HTMLElement.prototype, 'scrollTo', originalScrollTo)
    } else {
      Reflect.deleteProperty(HTMLElement.prototype, 'scrollTo')
    }
  })

  it('loops in both directions and selects the nearest copy for edge indicators', async () => {
    const wrapper = mount(AdsCardSlider, { props: { images } })
    await nextTick()
    const slider = wrapper.get('[data-horizontal-gesture]')
    const carousel = slider.element as HTMLElement
    const scrollTo = vi.mocked(carousel.scrollTo)

    expect(scrollTo).toHaveBeenCalledWith({ left: 300, behavior: 'instant' })
    expect(wrapper.findAll('[aria-hidden="true"] img')).toHaveLength(2)

    carousel.scrollLeft = 0
    await slider.trigger('touchstart')
    await slider.trigger('scroll')
    expect(wrapper.get('[aria-label="Ir al anuncio 3"]').attributes('aria-current')).toBe('true')
    vi.advanceTimersByTime(150)
    expect(scrollTo).toHaveBeenLastCalledWith({ left: 300, behavior: 'instant' })
    await slider.trigger('touchend')
    vi.advanceTimersByTime(150)
    expect(scrollTo).toHaveBeenLastCalledWith({ left: 900, behavior: 'instant' })

    carousel.scrollLeft = 900
    await wrapper.get('[aria-label="Ir al anuncio 1"]').trigger('click')
    expect(scrollTo).toHaveBeenLastCalledWith({ left: 1200 })

    carousel.scrollLeft = 1200
    await slider.trigger('scroll')
    expect(wrapper.get('[aria-label="Ir al anuncio 1"]').attributes('aria-current')).toBe('true')
    vi.advanceTimersByTime(150)
    expect(scrollTo).toHaveBeenLastCalledWith({ left: 300, behavior: 'instant' })

    carousel.scrollLeft = 300
    await wrapper.get('[aria-label="Ir al anuncio 3"]').trigger('click')
    expect(scrollTo).toHaveBeenLastCalledWith({ left: 0 })
    wrapper.unmount()
  })

  it('does not jump while a swipe is between slides and resets when images change', async () => {
    const wrapper = mount(AdsCardSlider, { props: { images } })
    await nextTick()
    const slider = wrapper.get('[data-horizontal-gesture]')
    const carousel = slider.element as HTMLElement
    const scrollTo = vi.mocked(carousel.scrollTo)
    scrollTo.mockClear()

    carousel.scrollLeft = 100
    await slider.trigger('scroll')
    vi.advanceTimersByTime(150)
    expect(scrollTo).not.toHaveBeenCalled()

    await wrapper.setProps({ images: [{ src: '/new.jpg', alt: 'Nuevo anuncio' }] })
    expect(scrollTo).toHaveBeenLastCalledWith({ left: 0, behavior: 'instant' })
    expect(wrapper.findAll('button')).toHaveLength(0)
    expect(wrapper.findAll('img')).toHaveLength(1)
    expect(wrapper.get('img').attributes('alt')).toBe('Nuevo anuncio')
    wrapper.unmount()
  })

  it('advances automatically and restarts the delay after scrolling or selecting a slide', async () => {
    const wrapper = mount(AdsCardSlider, { props: { images } })
    await nextTick()
    const slider = wrapper.get('[data-horizontal-gesture]')
    const carousel = slider.element as HTMLElement
    const scrollTo = vi.mocked(carousel.scrollTo)
    carousel.scrollLeft = 300
    scrollTo.mockClear()

    vi.advanceTimersByTime(4999)
    expect(scrollTo).not.toHaveBeenCalled()
    vi.advanceTimersByTime(1)
    expect(scrollTo).toHaveBeenLastCalledWith({ left: 600 })

    carousel.scrollLeft = 600
    await slider.trigger('scroll')
    vi.advanceTimersByTime(4000)
    carousel.scrollLeft = 900
    await slider.trigger('scroll')
    vi.advanceTimersByTime(4999)
    expect(scrollTo).toHaveBeenCalledTimes(1)
    vi.advanceTimersByTime(1)
    expect(scrollTo).toHaveBeenLastCalledWith({ left: 1200 })

    await wrapper.get('[aria-label="Ir al anuncio 2"]').trigger('click')
    scrollTo.mockClear()
    vi.advanceTimersByTime(4999)
    expect(scrollTo).not.toHaveBeenCalled()
    vi.advanceTimersByTime(1)
    expect(scrollTo).toHaveBeenCalledTimes(1)
    wrapper.unmount()
  })

  it('pauses while touching and clears the timer when images change or the component unmounts', async () => {
    const wrapper = mount(AdsCardSlider, { props: { images } })
    await nextTick()
    const slider = wrapper.get('[data-horizontal-gesture]')
    const carousel = slider.element as HTMLElement
    const scrollTo = vi.mocked(carousel.scrollTo)
    carousel.scrollLeft = 300
    scrollTo.mockClear()

    vi.advanceTimersByTime(4000)
    await slider.trigger('touchstart')
    vi.advanceTimersByTime(10000)
    expect(scrollTo).not.toHaveBeenCalled()
    await slider.trigger('touchend')
    vi.advanceTimersByTime(4999)
    expect(scrollTo).not.toHaveBeenCalled()
    vi.advanceTimersByTime(1)
    expect(scrollTo).toHaveBeenCalledWith({ left: 600 })

    await wrapper.setProps({ images: [images[0]!] })
    scrollTo.mockClear()
    vi.advanceTimersByTime(10000)
    expect(scrollTo).not.toHaveBeenCalled()

    await wrapper.setProps({ images })
    wrapper.unmount()
    scrollTo.mockClear()
    vi.advanceTimersByTime(10000)
    expect(scrollTo).not.toHaveBeenCalled()
  })

  it('renders no carousel when the image list is empty', () => {
    const wrapper = mount(AdsCardSlider, { props: { images: [] } })
    expect(wrapper.find('section').exists()).toBe(false)
    wrapper.unmount()
  })
})
