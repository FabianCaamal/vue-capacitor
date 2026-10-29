<script setup lang="ts">
import { kBlock, kBlockTitle, kList, kListItem } from "konsta/vue";

const payments = [
  { id: 1, title: "Renta", date: "01/11/2026", amount: "$8,500.00" },
  { id: 2, title: "Internet", date: "05/11/2026", amount: "$599.00" },
  { id: 3, title: "Electricidad", date: "10/11/2026", amount: "$430.50" },
];
</script>

<template>
  <div>
    <k-block-title>Próximos pagos</k-block-title>

    <k-list strong inset>
      <k-list-item
        v-for="payment in payments"
        :key="payment.id"
        :title="payment.title"
        :subtitle="payment.date"
        :after="payment.amount"
      />
    </k-list>

    <k-block>Los pagos mostrados son datos de ejemplo.</k-block>
  </div>
</template>
