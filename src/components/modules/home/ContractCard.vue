<script setup lang="ts">
import { computed } from 'vue'
import { Copy } from 'lucide-vue-next'
import { clipboardService } from '@/native/clipboard.native'
import type { Contrato } from '@/models/HomeResponse'
import { formatCurrency } from '@/helpers/formatCurrency'
import { dateFunctions } from '@/helpers/dateFunctions'

const props = defineProps<{ contract: Contrato }>()
const contract = computed(() => props.contract)

const copyContract = async () => {
  clipboardService.writeToClipboard(contract.value.folioContrato)
}
</script>

<template>
  <div>
    <div class="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
      <div class="flex min-w-0 items-center gap-1.5">
        <div class="flex flex-col">
          <div class="flex gap-1">
            <span class="text-fg-muted">Contrato</span>
            <strong class="min-w-0 text-lg break-all">{{ contract.folioContrato }}</strong>
          </div>

          <div class="flex gap-2">
            <div class="flex gap-1">
              <span class="text-fg-muted text-sm">Gp:</span>
              <strong class="min-w-0 text-sm break-all">
                {{ String(contract.grupo).padStart(4, '0') }}
              </strong>
            </div>

            <div class="flex gap-1">
              <span class="text-fg-muted text-sm">Int:</span>
              <strong class="min-w-0 text-sm break-all">
                {{ String(contract.integrante).padStart(3, '0') }}
              </strong>
            </div>
          </div>
        </div>

        <button
          v-if="false"
          type="button"
          aria-label="Copiar número de contrato"
          class="flex shrink-0 rounded-md border-0 bg-accent-soft p-1.25 text-accent"
          @click="copyContract"
        >
          <Copy :size="14" />
        </button>
      </div>

      <div class="rounded-pill bg-success-soft px-3 py-1.5 text-sm font-bold text-success">
        {{ contract.situacionContrato }}
      </div>
    </div>

    <div class="my-5 h-px bg-divider"></div>

    <div class="flex items-center gap-3">
      <div class="flex min-w-0 flex-1 flex-col gap-1">
        <span class="text-sm text-fg-muted">Saldo actual</span>
        <strong class="text-lg leading-tight sm:text-2xl">
          {{ formatCurrency(contract.pagos.importeActual) }}
        </strong>
      </div>

      <div class="flex min-w-0 flex-1 flex-col gap-0.5 border-l border-divider pl-4">
        <span class="text-sm text-fg-muted">Próximo pago</span>
        <strong class="text-base leading-tight">
          {{ dateFunctions.getFormat(contract.pagos.fechaVencimiento) }}
        </strong>
        <strong class="text-base leading-tight">
          {{ formatCurrency(contract.pagos.saldoPorVencer) }}
        </strong>
      </div>
    </div>
  </div>
</template>
