<script setup lang="ts">
import { Copy } from 'lucide-vue-next'
import type { Contract } from '@/models/Contract'
import { clipboardService } from '@/native/clipboard.native'

const props = defineProps<{ contract: Contract }>()

const copyContract = async () => {
  clipboardService.writeToClipboard(props.contract.number)
}
</script>

<template>
  <div>
    <div class="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
      <div class="flex min-w-0 items-center gap-1.5">
        <span class="text-fg-muted">Contrato</span>
        <strong class="min-w-0 text-lg break-all">{{ props.contract.number }}</strong>

        <button
          type="button"
          aria-label="Copiar número de contrato"
          class="flex shrink-0 rounded-md border-0 bg-accent-soft p-1.25 text-accent"
          @click="copyContract"
        >
          <Copy :size="14" />
        </button>
      </div>

      <div class="rounded-pill bg-success-soft px-3 py-1.5 text-sm font-bold text-success">
        {{ props.contract.status }}
      </div>
    </div>

    <div class="my-5 h-px bg-divider"></div>

    <div class="flex items-center gap-3">
      <div class="flex min-w-0 flex-1 flex-col gap-1">
        <span class="text-sm text-fg-muted">Saldo actual</span>
        <strong class="text-lg leading-tight sm:text-2xl">
          {{ props.contract.balance }}
        </strong>
      </div>

      <div class="flex min-w-0 flex-1 flex-col gap-0.5 border-l border-divider pl-4">
        <span class="text-sm text-fg-muted">Próximo pago</span>
        <strong class="text-base leading-tight">{{ props.contract.nextPayment }}</strong>
        <strong class="text-base leading-tight">{{ props.contract.paymentAmount }}</strong>
      </div>
    </div>
  </div>
</template>
