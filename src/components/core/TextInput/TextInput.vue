<script setup lang="ts">
import { useId } from 'vue'
import { FileText } from 'lucide-vue-next'

defineProps<{
  label: string
  placeholder: string
  icon?: unknown
}>()

const model = defineModel({ type: String, default: '' })
const id = useId()
</script>

<template>
  <div class="field">
    <label :for="id" class="field__label">{{ label }}</label>

    <div class="field__control">
      <span class="field__icon" aria-hidden="true">
        <component :is="icon ?? FileText" />
      </span>

      <input
        :id="id"
        v-model="model"
        class="field__input"
        type="text"
        inputmode="text"
        autocomplete="off"
        :placeholder="placeholder"
      />
    </div>
  </div>
</template>
