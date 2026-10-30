<script setup lang="ts">
import { kCard } from "konsta/vue";
import { Copy } from "lucide-vue-next";

interface Contract {
  number: string;
  status: string;
  balance: string;
  nextPayment: string;
  paymentAmount: string;
}

const props = defineProps<{
  contract: Contract;
}>();

const copyContract = async () => {
  await navigator.clipboard.writeText(props.contract.number);
};
</script>

<template>
  <kCard>
    <div class="flex items-center justify-between">
      <div class="flex flex-col gap-0.75">
        <span class="text-2xs">Contrato</span>

        <div class="flex items-center gap-1.75">
          <strong class="text-[14px]">{{ props.contract.number }}</strong>

          <button
            type="button"
            class="flex rounded-md border-0 bg-[#edf3fc] p-1.25 text-[#2463b8]"
            @click="copyContract"
          >
            <Copy :size="14" />
          </button>
        </div>
      </div>

      <div class="relative flex flex-col gap-0.75 hairline-l pl-4.5">
        <span class="text-2xs">Estatus</span>
        <div
          class="flex items-center gap-1.5 rounded-[20px] bg-[#dcf5e8] px-2.75 py-1 text-2xs font-bold text-[#079b55]"
        >
          <i class="h-1.75 w-1.75 rounded-full bg-[#16b96d]"></i>
          {{ props.contract.status }}
        </div>
      </div>
    </div>

    <div class="my-3 h-px hairline-b relative"></div>

    <div class="flex items-start justify-between">
      <div class="flex flex-1 flex-col gap-0.75">
        <span class="text-2xs">Saldo actual</span>
        <strong class="whitespace-nowrap text-[20px]">
          {{ props.contract.balance }}
        </strong>
      </div>

      <div class="relative flex flex-1 flex-col gap-0.5 hairline-l pl-4.5">
        <span class="text-2xs">Próximo pago</span>
        <strong class="text-sm">{{ props.contract.nextPayment }}</strong>
        <strong class="text-sm">{{ props.contract.paymentAmount }}</strong>
      </div>
    </div>
  </kCard>
</template>
