<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, shallowRef } from 'vue'
import type { Workbook, Worksheet } from 'exceljs'

const props = defineProps<{ file: File }>()
const workbook = shallowRef<Workbook | null>(null)
const sheetIndex = ref(0)
const rowPage = ref(0)
const loading = ref(true)
const error = ref('')
const rowsPerPage = 50
let disposed = false

const sheet = computed<Worksheet | undefined>(() => workbook.value?.worksheets[sheetIndex.value])
const pageCount = computed(() => Math.max(1, Math.ceil((sheet.value?.rowCount ?? 0) / rowsPerPage)))
const columns = computed(() => sheet.value?.columnCount ?? 0)
const rows = computed(() => {
  const currentSheet = sheet.value
  if (!currentSheet) return []
  const start = rowPage.value * rowsPerPage + 1
  const end = Math.min(start + rowsPerPage - 1, currentSheet.rowCount)
  return Array.from({ length: Math.max(0, end - start + 1) }, (_, index) => {
    const row = currentSheet.getRow(start + index)
    return {
      number: row.number,
      cells: Array.from({ length: columns.value }, (_, column) => row.getCell(column + 1).text),
    }
  })
})

onMounted(async () => {
  try {
    const ExcelJS = await import('exceljs')
    const result = new ExcelJS.Workbook()
    await result.xlsx.load(await props.file.arrayBuffer())
    if (disposed) return
    if (!result.worksheets.length) throw new Error('El archivo no contiene hojas')
    workbook.value = result
  } catch (cause) {
    if (disposed) return
    console.error('Error al abrir el archivo Excel:', cause)
    error.value =
      'No se pudo abrir el Excel. Verifica que sea un archivo .xlsx válido y sin protección.'
  } finally {
    if (!disposed) loading.value = false
  }
})
onBeforeUnmount(() => {
  disposed = true
})
</script>

<template>
  <div class="flex min-h-0 flex-1 flex-col">
    <p v-if="loading" class="p-4" role="status">Cargando Excel...</p>
    <p v-else-if="error" class="p-4 text-red-600" role="alert">{{ error }}</p>
    <template v-else-if="workbook && sheet">
      <div
        class="flex flex-wrap items-center justify-center gap-3 border-b border-(--app-line) p-2"
      >
        <label>
          Hoja:
          <select
            v-model.number="sheetIndex"
            class="max-w-40 rounded border border-(--app-line) bg-(--app-surface) p-1"
            @change="rowPage = 0"
          >
            <option v-for="(item, index) in workbook.worksheets" :key="item.id" :value="index">
              {{ item.name }}
            </option>
          </select>
        </label>
        <button
          type="button"
          class="p-2 text-(--app-accent) disabled:opacity-40"
          :disabled="rowPage === 0"
          @click="rowPage--"
        >
          Anterior
        </button>
        <span>{{ rowPage + 1 }} / {{ pageCount }}</span>
        <button
          type="button"
          class="p-2 text-(--app-accent) disabled:opacity-40"
          :disabled="rowPage + 1 >= pageCount"
          @click="rowPage++"
        >
          Siguiente
        </button>
      </div>
      <div class="min-h-0 flex-1 overflow-auto">
        <p v-if="!rows.length || !columns" class="p-4">Esta hoja está vacía.</p>
        <table v-else class="border-collapse text-sm">
          <tbody>
            <tr v-for="row in rows" :key="row.number">
              <th scope="row" class="border border-(--app-line) bg-(--app-surface-muted) px-3 py-2">
                {{ row.number }}
              </th>
              <td
                v-for="(cell, index) in row.cells"
                :key="index"
                class="min-w-28 border border-(--app-line) px-3 py-2 whitespace-pre-wrap"
              >
                {{ cell }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </template>
  </div>
</template>
