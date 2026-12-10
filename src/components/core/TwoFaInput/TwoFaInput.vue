<script setup lang="ts">
import { ref, watch } from 'vue'

const model = defineModel({ type: String, default: '' })
const props = defineProps({
  rows: {
    type: Number,
    default: 6,
    validator: (value: number) => Number.isInteger(value) && value > 0,
  },
  loading: {
    type: Boolean,
    default: false,
  },
})

const inputs = ref<HTMLInputElement[]>([])
const digits = ref<string[]>([])

function updateModel() {
  model.value = digits.value.join('')
}
function enterDigits(index: number, value: string) {
  const entered = value.replace(/\D/g, '')
  if (!entered) {
    digits.value[index] = ''
  } else {
    for (let offset = 0; offset < entered.length && index + offset < props.rows; offset++) {
      digits.value[index + offset] = entered[offset]!
    }
    inputs.value[Math.min(index + entered.length, props.rows - 1)]?.focus()
  }
  updateModel()
}

function onInput(index: number, event: Event) {
  const input = event.target as HTMLInputElement
  enterDigits(index, input.value)
  input.value = digits.value[index] ?? ''
}
function onPaste(index: number, event: ClipboardEvent) {
  event.preventDefault()
  const value = event.clipboardData?.getData('text') ?? ''
  if (/\d/.test(value)) enterDigits(index, value)
}
function onKeydown(index: number, event: KeyboardEvent) {
  if (event.key === 'Backspace' && !digits.value[index] && index > 0) {
    event.preventDefault()
    digits.value[index - 1] = ''
    updateModel()
    inputs.value[index - 1]?.focus()
  } else if (event.key === 'ArrowLeft' && index > 0) {
    event.preventDefault()
    inputs.value[index - 1]?.focus()
  } else if (event.key === 'ArrowRight' && index < props.rows - 1) {
    event.preventDefault()
    inputs.value[index + 1]?.focus()
  }
}

watch(
  [model, () => props.rows],
  ([value, rows], previous) => {
    if (value !== digits.value.join('')) {
      const characters = value.replace(/\D/g, '').slice(0, rows).split('')
      digits.value = Array.from({ length: rows }, (_, index) => characters[index] ?? '')
    } else if (rows !== previous?.[1]) {
      digits.value = Array.from({ length: rows }, (_, index) => digits.value[index] ?? '')
    }
    if (value.length > rows) updateModel()
  },
  { immediate: true },
)
</script>

<template>
  <div class="two-fa-input" role="group" aria-label="Código de verificación">
    <input
      v-for="(_, index) in digits"
      :key="index"
      ref="inputs"
      :id="`two-fa-input-${index}`"
      class="two-fa-input__digit"
      type="text"
      inputmode="numeric"
      pattern="[0-9]*"
      placeholder="-"
      :autocomplete="index === 0 ? 'one-time-code' : 'off'"
      :aria-label="`Dígito ${index + 1} de ${rows}`"
      :value="digits[index]"
      :disabled="loading"
      @focus="($event.target as HTMLInputElement).select()"
      @input="onInput(index, $event)"
      @paste="onPaste(index, $event)"
      @keydown="onKeydown(index, $event)"
    />
  </div>
</template>

<style scoped>
.two-fa-input {
  display: flex;
  justify-content: space-between;
  gap: 0.5rem;
  max-width: 100%;
  padding: 3px;
  overflow-x: auto;
}

.two-fa-input__digit {
  flex: 1 0 2.5rem;
  width: 2.5rem;
  max-width: 3.5rem;
  padding: 0.5rem;
  height: var(--app-auth-field-height);
  border: var(--app-field-border-width) solid var(--app-line);
  border-radius: var(--app-radius-field);
  background: var(--app-field-bg);
  color: var(--app-fg);
  text-align: center;
  font-size: 1.25rem;
}

.two-fa-input__digit:focus-visible {
  outline: 2px solid var(--app-focus);
  outline-offset: 2px;
}
</style>
