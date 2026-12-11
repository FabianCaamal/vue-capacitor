<script setup lang="ts">
import { useId } from 'vue'
import { FileText } from 'lucide-vue-next'

defineProps<{
  label: string
  placeholder: string
  icon?: unknown
  textError?: string
  maxLength?: number
}>()

const model = defineModel({ type: String, default: '' })
const id = useId()
</script>

<template>
  <div class="field">
    <label :for="id" class="field__label">{{ label }}</label>

    <div class="field__control" :class="{ 'field__control--error': textError }">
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
        :maxlength="maxLength"
        :aria-invalid="textError ? 'true' : undefined"
        :aria-describedby="textError ? `${id}-error` : undefined"
      />
    </div>

    <span v-if="textError" :id="`${id}-error`" class="field__error">{{ textError }}</span>
  </div>
</template>

<style scoped>
.field {
  position: relative;
  margin-bottom: 0.75rem; /* Add some space below the field */
}

.field__control--error,
.field__control--error:focus-within {
  border-color: var(--app-brand-red);
}

.field__control--error:focus-within {
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--app-brand-red) 18%, transparent);
}

.field__error {
  position: absolute;
  top: 100%;
  left: 0;
  margin-top: 5px;
  margin-left: 5px;
  color: var(--app-brand-red);
  font-size: 0.75rem;
  line-height: 1.2;
}
</style>
