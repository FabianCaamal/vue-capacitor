<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import {
  getDocument,
  GlobalWorkerOptions,
  type PDFDocumentProxy,
  type RenderTask,
} from 'pdfjs-dist/legacy/build/pdf.mjs'
import workerUrl from 'pdfjs-dist/legacy/build/pdf.worker.mjs?url'

const props = defineProps<{ source: string | File }>()
GlobalWorkerOptions.workerSrc = workerUrl

let width = 0
let renderTask: RenderTask | null = null
let renderVersion = 0
let disposed = false
let observer: ResizeObserver | null = null
let loadingTask: ReturnType<typeof getDocument> | null = null

const container = ref<HTMLElement | null>(null)
const canvas = ref<HTMLCanvasElement | null>(null)
const document = shallowRef<PDFDocumentProxy | null>(null)
const pageNumber = ref(1)
const zoom = ref(1)
const loading = ref(true)
const error = ref('')

async function renderPage() {
  const pdf = document.value
  const element = canvas.value
  if (!pdf || !element || !width) return

  const version = ++renderVersion
  try {
    const previousTask = renderTask
    if (previousTask) {
      previousTask.cancel()
      try {
        await previousTask.promise
      } catch (cause) {
        if (!(cause instanceof Error && cause.name === 'RenderingCancelledException')) throw cause
      }
      if (renderTask === previousTask) renderTask = null
    }
    if (disposed || version !== renderVersion) return

    const page = await pdf.getPage(pageNumber.value)
    if (disposed || version !== renderVersion) return
    const baseViewport = page.getViewport({ scale: 1 })
    const viewport = page.getViewport({ scale: (width / baseViewport.width) * zoom.value })
    const outputScale = Math.min(window.devicePixelRatio || 1, 2)
    const context = element.getContext('2d')
    if (!context) throw new Error('Canvas no disponible')
    element.width = Math.floor(viewport.width * outputScale)
    element.height = Math.floor(viewport.height * outputScale)
    element.style.width = `${viewport.width}px`
    element.style.height = `${viewport.height}px`
    renderTask = page.render({
      canvas: element,
      canvasContext: context,
      viewport,
      transform: [outputScale, 0, 0, outputScale, 0, 0],
    })
    await renderTask.promise
    if (!disposed && version === renderVersion) error.value = ''
  } catch (cause) {
    if (disposed || version !== renderVersion) return
    console.error('Error al mostrar el PDF:', cause)
    error.value = 'No se pudo mostrar esta página del PDF.'
  }
}
function zoomIn() {
  zoom.value = Math.min(zoom.value + 0.25, 3)
}
function zoomOut() {
  zoom.value = Math.max(zoom.value - 0.25, 0.5)
}
function resetZoom() {
  zoom.value = 1
}
function handleWheel(event: WheelEvent) {
  if (!event.ctrlKey && !event.metaKey) return
  event.preventDefault()
  if (event.deltaY < 0) zoomIn()
  else zoomOut()
}

watch([pageNumber, zoom], () => {
  void renderPage()
})

onMounted(async () => {
  if (container.value) {
    observer = new ResizeObserver((entries) => {
      const nextWidth = Math.floor(entries[0]?.contentRect.width ?? 0)
      if (nextWidth !== width) {
        width = nextWidth
        void renderPage()
      }
    })
    observer.observe(container.value)
  }

  try {
    const source =
      typeof props.source === 'string'
        ? { url: props.source }
        : { data: new Uint8Array(await props.source.arrayBuffer()) }
    if (disposed) return
    loadingTask = getDocument(source)
    document.value = await loadingTask.promise
    if (disposed) return
    await renderPage()
  } catch (cause) {
    if (disposed) return
    console.error('Error al abrir el PDF:', cause)
    error.value = 'No se pudo abrir el PDF. Verifica que el archivo no esté dañado o protegido.'
  } finally {
    if (!disposed) loading.value = false
  }
})
onBeforeUnmount(() => {
  disposed = true
  renderVersion++
  observer?.disconnect()
  renderTask?.cancel()
  if (loadingTask)
    void loadingTask.destroy().catch((cause) => console.error('Error al cerrar el PDF:', cause))
})
</script>

<template>
  <div class="flex min-h-0 flex-1 flex-col">
    <template v-if="document">
      <div class="flex items-center justify-center gap-3 border-b border-(--app-line) p-2">
        <template v-if="document.numPages > 1">
          <button
            type="button"
            class="p-2 text-(--app-accent) disabled:opacity-40"
            :disabled="pageNumber <= 1"
            @click="pageNumber--"
          >
            Anterior
          </button>

          <span>Página {{ pageNumber }} de {{ document.numPages }}</span>

          <button
            type="button"
            class="p-2 text-(--app-accent) disabled:opacity-40"
            :disabled="pageNumber >= document.numPages"
            @click="pageNumber++"
          >
            Siguiente
          </button>
        </template>

        <div v-if="false" class="ml-auto flex items-center gap-1">
          <button
            type="button"
            class="size-9 rounded-full text-lg text-(--app-accent) disabled:opacity-40"
            :disabled="zoom <= 0.5"
            aria-label="Alejar PDF"
            title="Alejar"
            @click="zoomOut"
          >
            −
          </button>
          <button
            type="button"
            class="min-w-16 px-2 py-2 text-sm text-(--app-accent)"
            aria-label="Restablecer zoom"
            title="Restablecer zoom"
            @click="resetZoom"
          >
            {{ Math.round(zoom * 100) }}%
          </button>
          <button
            type="button"
            class="size-9 rounded-full text-lg text-(--app-accent) disabled:opacity-40"
            :disabled="zoom >= 3"
            aria-label="Acercar PDF"
            title="Acercar"
            @click="zoomIn"
          >
            +
          </button>
        </div>
      </div>
    </template>

    <div class="min-h-0 flex-1 overflow-auto" @wheel="handleWheel">
      <p v-if="loading" class="p-4" role="status">Cargando PDF...</p>
      <p v-if="error" class="p-4 text-red-600" role="alert">{{ error }}</p>
      <div ref="container" class="mx-auto w-full max-w-4xl mt-4">
        <canvas ref="canvas" class="block" aria-label="Página del documento PDF" />
      </div>
    </div>
  </div>
</template>
