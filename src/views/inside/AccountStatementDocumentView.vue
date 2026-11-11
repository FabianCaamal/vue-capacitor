<script setup lang="ts">
import { ref, shallowRef } from 'vue'
import { useRouter } from 'vue-router'
import { ChevronLeftIcon, Download, EllipsisVertical, Share2 } from 'lucide-vue-next'
import { kLink, kList, kListItem, kNavbar, kPage, kPopover } from 'konsta/vue'

import { routesNames } from '@/router/routesNames'
import PdfDocumentViewer from '@/components/modules/accountStatus/PdfDocumentViewer.vue'
import SpreadsheetViewer from '@/components/modules/accountStatus/SpreadsheetViewer.vue'
import samplePdfUrl from '@/data/Google.pdf?url'

const router = useRouter()
const documentType = ref<'pdf' | 'xlsx'>('pdf')
const documentSource = shallowRef<string | File>(samplePdfUrl)
const spreadsheetFile = shallowRef<File | null>(null)
const documentName = ref('16 de junio, 2024')
const selectionError = ref(false)
const viewerKey = ref(0)
const popoverTargetRef = ref<HTMLElement>()
const popoverOpened = ref(false)

const openPopover = (targetRef: HTMLElement) => {
  popoverTargetRef.value = targetRef
  popoverOpened.value = true
}

const popoverItems = [
  { title: 'Descargar', icon: Download, click: () => (popoverOpened.value = false) },
  { title: 'Compartir', icon: Share2, click: () => (popoverOpened.value = false) },
]
</script>

<template>
  <kPage>
    <kNavbar title="Estado de cuenta" :subtitle="documentName" class="top-0 sticky">
      <template #left>
        <kLink navbar @click="router.push({ name: routesNames.accountStatus })">
          <ChevronLeftIcon />
        </kLink>
      </template>

      <template #right>
        <kLink navbar class="popover-navbar-link" @click="openPopover($event.currentTarget)">
          <EllipsisVertical />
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
