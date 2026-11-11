<script setup lang="ts">
import { ref, shallowRef } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowLeft, FolderOpen } from 'lucide-vue-next'
import PdfDocumentViewer from '@/components/modules/accountStatus/PdfDocumentViewer.vue'
import SpreadsheetViewer from '@/components/modules/accountStatus/SpreadsheetViewer.vue'
import samplePdfUrl from '@/data/CURP.pdf?url'
import { routesNames } from '@/router/routesNames'

const router = useRouter()
const documentType = ref<'pdf' | 'xlsx'>('pdf')
const documentSource = shallowRef<string | File>(samplePdfUrl)
const spreadsheetFile = shallowRef<File | null>(null)
const documentName = ref('PDF de ejemplo')
const selectionError = ref('')
const viewerKey = ref(0)

function selectDocument(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  input.value = ''
  if (!file) return

  const extension = file.name.split('.').pop()?.toLowerCase()
  if (extension !== 'pdf' && extension !== 'xlsx') {
    selectionError.value = 'Selecciona un archivo PDF o Excel (.xlsx).'
    return
  }

  selectionError.value = ''
  documentType.value = extension
  documentSource.value = file
  spreadsheetFile.value = extension === 'xlsx' ? file : null
  documentName.value = file.name
  viewerKey.value++
}
</script>

<template>
  <div class="document-screen">
    <header class="document-header">
      <button
        type="button"
        class="document-action"
        aria-label="Volver al estado de cuenta"
        @click="router.push({ name: routesNames.accountStatus })"
      >
        <ArrowLeft :size="22" />
      </button>
      <div class="min-w-0 flex-1">
        <h1 class="font-bold">Estado de cuenta</h1>
        <p class="truncate text-sm text-(--app-fg-muted)">{{ documentName }}</p>
      </div>
      <label class="document-action cursor-pointer" title="Abrir PDF o Excel">
        <FolderOpen :size="22" />
        <span class="sr-only">Abrir PDF o Excel</span>
        <input
          class="sr-only"
          type="file"
          accept=".pdf,.xlsx,application/pdf,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          @change="selectDocument"
        />
      </label>
    </header>

    <p v-if="selectionError" class="px-4 py-2 text-red-600" role="alert">
      {{ selectionError }}
    </p>

    <PdfDocumentViewer
      v-if="documentType === 'pdf'"
      :key="`pdf-${viewerKey}`"
      :source="documentSource"
    />
    <SpreadsheetViewer
      v-else-if="spreadsheetFile"
      :key="`spreadsheet-${viewerKey}`"
      :file="spreadsheetFile"
    />
  </div>
</template>

<style scoped>
.document-screen {
  display: flex;
  flex-direction: column;
  height: 100dvh;
  padding-top: env(safe-area-inset-top);
  padding-bottom: env(safe-area-inset-bottom);
  background: var(--app-bg-page);
  color: var(--app-fg);
}

.document-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem 1rem;
  border-bottom: 1px solid var(--app-line);
}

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
