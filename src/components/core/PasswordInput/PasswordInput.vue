<script setup lang="ts">
import { ref, useId } from 'vue'
import { Eye, EyeOff, Lock } from 'lucide-vue-next'

defineProps<{
  label: string
  placeholder: string
  icon?: unknown
}>()

const model = defineModel({ type: String, default: '' })
const id = useId()
const isPasswordVisible = ref(false)
</script>

<template>
  <div class="field">
    <label :for="id" class="field__label">{{ label }}</label>

    <div class="field__control">
      <span class="field__icon" aria-hidden="true">
        <component :is="icon ?? Lock" />
      </span>

      <input
        :id="id"
        v-model="model"
        class="field__input"
        :type="isPasswordVisible ? 'text' : 'password'"
        autocomplete="current-password"
        :placeholder="placeholder"
      />

      <button
        class="field__visibility-toggle"
        type="button"
        :aria-label="isPasswordVisible ? 'Ocultar contraseña' : 'Mostrar contraseña'"
        :aria-pressed="isPasswordVisible"
        :aria-controls="id"
        @click="isPasswordVisible = !isPasswordVisible"
      >
        <component :is="isPasswordVisible ? EyeOff : Eye" aria-hidden="true" />
      </button>
    </div>
  </div>
</template>
