<script setup lang="ts">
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
  <section class="rounded-[18px] bg-white px-[17px] py-[15px] shadow-[0_4px_15px_rgba(22,50,90,0.08)]">
    <div class="flex items-center justify-between">
      <div class="flex flex-col gap-[3px]">
        <span class="text-[10px] text-[#71809a]">Contrato</span>

        <div class="flex items-center gap-[7px]">
          <strong class="text-[14px]">{{ props.contract.number }}</strong>

          <button
            type="button"
            class="flex rounded-[6px] border-0 bg-[#edf3fc] p-[5px] text-[#2463b8]"
            @click="copyContract"
          >
            <Copy :size="14" />
          </button>
        </div>
      </div>

      <div class="flex flex-col gap-[3px] border-l border-[#edf0f5] pl-[18px]">
        <span class="text-[10px] text-[#71809a]">Estatus</span>
        <div
          class="flex items-center gap-[6px] rounded-[20px] bg-[#dcf5e8] px-[11px] py-1 text-[12px] font-bold text-[#079b55]"
        >
          <i class="h-[7px] w-[7px] rounded-full bg-[#16b96d]"></i>
          {{ props.contract.status }}
        </div>
      </div>
    </div>

    <div class="my-3 h-px bg-[#edf0f5]"></div>

    <div class="flex items-start justify-between">
      <div class="flex flex-1 flex-col gap-[3px]">
        <span class="text-[10px] text-[#71809a]">Saldo actual</span>
        <strong class="whitespace-nowrap text-[20px]">
          {{ props.contract.balance }}
        </strong>
      </div>

      <div class="flex flex-1 flex-col gap-[3px] border-l border-[#edf0f5] pl-[18px]">
        <span class="text-[10px] text-[#71809a]">Próximo pago</span>
        <strong class="text-[12px]">{{ props.contract.nextPayment }}</strong>
        <strong class="text-[12px]">{{ props.contract.paymentAmount }}</strong>
      </div>
    </div>
  </section>
</template>
