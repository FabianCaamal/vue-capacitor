<script setup lang="ts">
import { kDialog, kDialogButton } from 'konsta/vue'

const alertOpened = defineModel<boolean>()

const $props = defineProps<{
  title?: string
  message?: string
  primaryButtonText?: string
}>()

function onClose() {
  alertOpened.value = false
}
</script>

<template>
  <kDialog v-model:opened="alertOpened" @backdropclick="onClose">
    <template #title>{{ $props.title ?? 'Error' }}</template>

    <p>{{ $props.message ?? 'Ha ocurrido un error. Por favor, inténtalo de nuevo.' }}</p>

    <template #buttons>
      <kDialogButton strong @click="onClose">
        {{ $props.primaryButtonText ?? 'Ok' }}
      </kDialogButton>
    </template>
  </kDialog>
</template>
