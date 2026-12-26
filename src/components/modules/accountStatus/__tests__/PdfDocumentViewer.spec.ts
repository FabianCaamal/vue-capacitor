import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import PdfDocumentViewer from '../PdfDocumentViewer.vue'

const { getDocument } = vi.hoisted(() => ({
  getDocument: vi.fn<(source: string | { data: Uint8Array }) => unknown>(),
}))

vi.mock('pdfjs-dist/legacy/build/pdf.mjs', () => ({
  getDocument,
  GlobalWorkerOptions: { workerSrc: '' },
}))

function makeTouchEvent(type: string, touches: Array<{ clientX: number; clientY: number }>) {
  const event = new Event(type, { bubbles: true, cancelable: true })
  Object.defineProperty(event, 'touches', { value: touches })
  return event
}

describe('PdfDocumentViewer', () => {
  beforeEach(() => {
    getDocument.mockReset()
    getDocument.mockReturnValue({
      promise: Promise.resolve({
        numPages: 1,
        getPage: async () => ({
          getViewport: ({ scale }: { scale: number }) => ({
            width: 600 * scale,
            height: 800 * scale,
          }),
          render: () => ({ promise: Promise.resolve(), cancel: vi.fn<() => void>() }),
        }),
      }),
      destroy: () => Promise.resolve(),
    })
    vi.stubGlobal(
      'ResizeObserver',
      class {
        observe(callbackTarget: Element) {
          this.callback(
            [
              {
                contentRect: new DOMRect(0, 0, 600, 0),
                target: callbackTarget,
                borderBoxSize: [],
                contentBoxSize: [],
                devicePixelContentBoxSize: [],
              },
            ],
            {} as ResizeObserver,
          )
        }
        disconnect() {}
        callback: ResizeObserverCallback = () => {}

        constructor(callback: ResizeObserverCallback) {
          this.callback = callback
        }
      },
    )
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(
      {} as CanvasRenderingContext2D,
    )
  })

  afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  it('zooms with a two-finger pinch and prevents the browser gesture', async () => {
    const wrapper = mount(PdfDocumentViewer, { props: { source: 'document.pdf' } })
    await flushPromises()
    const scrollArea = wrapper.find('.overflow-auto').element

    scrollArea.dispatchEvent(
      makeTouchEvent('touchstart', [
        { clientX: 100, clientY: 0 },
        { clientX: 200, clientY: 0 },
      ]),
    )
    const moveEvent = makeTouchEvent('touchmove', [
      { clientX: 50, clientY: 0 },
      { clientX: 250, clientY: 0 },
    ])
    scrollArea.dispatchEvent(moveEvent)
    await flushPromises()

    expect(moveEvent.defaultPrevented).toBe(true)
    expect(wrapper.get('canvas').element.style.width).toBe('1200px')
    wrapper.unmount()
  })

  it('renders PDF data supplied as a Blob', async () => {
    const blob = new Blob(['pdf bytes'], { type: 'application/pdf' })
    const wrapper = mount(PdfDocumentViewer, { props: { source: blob } })
    await flushPromises()

    expect(getDocument).toHaveBeenCalledWith({
      data: new Uint8Array(new TextEncoder().encode('pdf bytes')),
    })
    expect(wrapper.get('canvas').element.style.width).toBe('600px')
    wrapper.unmount()
  })
})
