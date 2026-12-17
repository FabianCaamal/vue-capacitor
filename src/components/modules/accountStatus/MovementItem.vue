<script setup lang="ts">
import { CheckIcon } from 'lucide-vue-next'
// import type { Movement } from '@/models/AccountStatement'
import { kListItem } from 'konsta/vue'

defineProps<{ payment: { title: string; amount: string; date: string; balance: string } }>()
</script>

<template>
  <kListItem :title="payment.title">
    <template #media>
      <div class="flex items-center justify-center w-7 h-7 bg-check-soft rounded-full">
        <CheckIcon class="w-4 h-4 text-white" />
      </div>
    </template>

    <template #after>
      <div class="text-green-600 font-bold">
        <span>{{ payment.amount }}</span>
      </div>
    </template>

    <template #footer>
      <div class="flex justify-between">
        <span>{{ payment.date }}</span>
        <span>{{ payment.balance }}</span>
      </div>
    </template>
  </kListItem>
</template>
