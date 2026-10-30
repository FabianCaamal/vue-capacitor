<script setup lang="ts">
import { ref } from "vue";
import { CreditCard, CalendarDays, FileText } from "lucide-vue-next";
import ContractCard from "@/components/ContractCard.vue";

const contract = ref({
  number: "JF-2324-09123",
  status: "Activo",
  balance: "$185,320 MXN",
  nextPayment: "15 Nov 2024",
  paymentAmount: "$5,200 MXN",
});

const actions = [
  { label: "Mis pagos", icon: CreditCard, route: "/payments" },
  { label: "Calendario", icon: CalendarDays, route: "/calendar" },
  {
    label: "Estado de cuenta",
    icon: FileText,
    route: "/account-statement",
  },
];
</script>

<template>
  <header
    class="relative h-[25dvh] bg-[linear-gradient(145deg,#164c9b_0%,#07377e_75%,#092c65_100%)] px-6.25 pt-[calc(env(safe-area-inset-top)+16px)] text-white after:pointer-events-none after:absolute after:bottom-0 after:left-0 after:h-18.75 after:w-full after:bg-[linear-gradient(to_bottom,transparent,rgba(255,255,255,0.15))] after:content-['']"
  >
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-2.25">
        <div
          class="grid h-8 w-11 place-items-center rounded-full border-2 border-white font-extrabold"
        >
          H
        </div>
        <div class="flex flex-col text-lg leading-5 font-extrabold">
          HYUNDAI
          <span>Contigo</span>
        </div>
      </div>
    </div>

    <div class="mt-5.5">
      <h1 class="m-0 text-3xl leading-[1.2] font-[750]">Hola, Carlos</h1>
      <p class="mt-0.5 text-sm leading-4 opacity-90">
        Aquí está la información<br />
        de tu contrato.
      </p>
    </div>
  </header>

  <main class="relative -top-3.75 z-4 px-4 pb-6">
    <ContractCard :contract="contract" />

    <section class="mt-3 grid grid-cols-3 gap-2.25">
      <button
        v-for="action in actions"
        :key="action.route"
        type="button"
        class="flex h-24 min-w-0 scale-100 flex-col items-center justify-center gap-2.25 rounded-2xl border-0 bg-white text-[#10244a] shadow-[0_4px_12px_rgba(22,50,90,0.08)] transition-transform active:scale-[0.97]"
      >
        <div class="grid h-10.5 w-10.5 place-items-center rounded-full bg-[#eaf1fc] text-[#2866bd]">
          <component :is="action.icon" :size="20" />
        </div>

        <span class="text-center text-2xs font-[650]">{{ action.label }}</span>
      </button>
    </section>
  </main>
</template>
