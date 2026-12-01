<script setup lang="ts">
import { ref, shallowRef } from 'vue'
import { useRouter } from 'vue-router'
import { Mail, Share } from 'lucide-vue-next'
import {
  kDialog,
  kDialogButton,
  kLink,
  kList,
  kListItem,
  kNavbar,
  kNavbarBackLink,
  kPage,
  kPopover,
} from 'konsta/vue'

import {
  DocumentShareError,
  shareDocument as shareDocumentNative,
} from '@/native/documentShare.native'
import PdfDocumentViewer from '@/components/modules/accountStatus/PdfDocumentViewer.vue'
import SpreadsheetViewer from '@/components/modules/accountStatus/SpreadsheetViewer.vue'
import samplePdfUrl from '@/data/Google.pdf?url'

const $router = useRouter()

const viewerKey = ref(0)
const popoverOpened = ref(false)
const selectionError = ref(false)
const shareError = ref('Error temporal')
const sharing = ref(false)
const popoverTargetRef = ref<HTMLElement>()
const documentName = ref('16 de junio, 2024')
const documentType = ref<'pdf' | 'xlsx'>('pdf')
const documentSource = shallowRef<string | File>(samplePdfUrl)
const spreadsheetFile = shallowRef<File | null>(null)

const openPopover = (targetRef: HTMLElement) => {
  popoverTargetRef.value = targetRef
  popoverOpened.value = true
}
const shareDocument = async () => {
  popoverOpened.value = false
  if (sharing.value) return
  shareError.value = ''
  sharing.value = true

  try {
    const source = documentType.value === 'xlsx' ? spreadsheetFile.value : documentSource.value
    if (!source) throw new DocumentShareError('No hay un documento disponible para compartir.')

    await shareDocumentNative(source, documentType.value)
  } catch (error) {
    console.error('Error al compartir el documento:', error)
    shareError.value =
      error instanceof DocumentShareError ? error.message : 'No se pudo compartir el documento.'
  } finally {
    sharing.value = false
  }
}

const popoverItems = [
  { title: 'Enviar por correo', icon: Mail, click: shareDocument },
  // { title: 'Compartir', icon: Share2, click: () => (popoverOpened.value = false) },
]
</script>

<template>
  <kPage>
    <kNavbar title="Estado de cuenta" :subtitle="documentName" class="top-0 sticky">
      <template #left>
        <kNavbarBackLink text="Back" @click="() => $router.back()" />
      </template>

      <template #right>
        <kLink icon-only @click="openPopover($event.currentTarget)">
          <Share />
        </kLink>
      </template>
    </kNavbar>

    <kPopover
      :opened="popoverOpened"
      :target="popoverTargetRef"
      @backdropclick="() => (popoverOpened = false)"
    >
      <kList nested>
        <template v-for="item in popoverItems" :key="item.title">
          <kListItem link :title="item.title" @click="item.click">
            <template #media>
              <component :is="item.icon" :size="18" />
            </template>
          </kListItem>
        </template>
      </kList>
    </kPopover>

    <kDialog :opened="shareError != ''">
      <template #title>Error</template>

      <span> {{ shareError }} </span>

      <template #buttons>
        <kDialogButton class="k-color-brand-red" @click="shareError = ''"> Aceptar </kDialogButton>
      </template>
    </kDialog>

    <p v-if="selectionError" class="text-center pt-10 text-red-600" role="alert">
      Error en la selección del documento.
    </p>

    <PdfDocumentViewer
      v-else-if="documentType === 'pdf'"
      :key="`pdf-${viewerKey}`"
      :source="documentSource"
    />
    <SpreadsheetViewer
      v-else-if="spreadsheetFile"
      :key="`spreadsheet-${viewerKey}`"
      :file="spreadsheetFile"
    />
  </kPage>
</template>

<style scoped>
.document-action {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  flex-shrink: 0;
  color: var(--app-accent);
}
</style>
