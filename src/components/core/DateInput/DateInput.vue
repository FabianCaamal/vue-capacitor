<script setup lang="ts">
import { Calendar } from 'lucide-vue-next'
import { useId } from 'vue'

defineProps({
  label: { type: String, default: 'Fecha de nacimiento' },
  placeholder: { type: String, default: 'DD/MM/AAAA' },
})

// Valor en formato DD/MM/AAAA
const model = defineModel({ type: String, default: '' })
const id = useId()

function formatear(valor: string) {
  const d = valor.replace(/\D/g, '').slice(0, 8)
  if (d.length <= 2) return d
  if (d.length <= 4) return `${d.slice(0, 2)}/${d.slice(2)}`
  return `${d.slice(0, 2)}/${d.slice(2, 4)}/${d.slice(4)}`
}

function onInput(e: InputEvent) {
  const target = e.target as HTMLInputElement
  const formateado = formatear(target.value)

  target.value = formateado
  model.value = formateado
}
</script>

<template>
  <div class="field">
    <label :for="id" class="field__label">{{ label }}</label>

    <div class="field__control">
      <span class="field__icon" aria-hidden="true">
        <Calendar />
      </span>

      <input
        :id="id"
        :value="model"
        class="field__input"
        type="text"
        inputmode="numeric"
        autocomplete="bday"
        maxlength="10"
        :placeholder="placeholder"
        @input="onInput"
      />
    </div>
  </div>
</template>
