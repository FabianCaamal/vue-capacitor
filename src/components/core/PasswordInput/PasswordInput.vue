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

<style scoped>
.field {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  font-family: var(--app-font-sans);
}

.field__label {
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--app-fg);
}

.field__control {
  display: flex;
  align-items: center;
  height: var(--app-field-height);
  background: var(--app-field-bg);
  border: 1.5px solid var(--app-line);
  border-radius: var(--app-radius-field);
  transition:
    border-color 0.15s,
    box-shadow 0.15s;
}

.field__control:focus-within {
  border-color: var(--app-focus);
  box-shadow: 0 0 0 3px var(--app-focus-ring);
}

.field__icon {
  display: grid;
  place-items: center;
  width: var(--app-field-height);
  height: 100%;
  color: var(--app-fg);
  flex-shrink: 0;
}

.field__visibility-toggle {
  display: grid;
  place-items: center;
  width: var(--app-field-height);
  height: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--app-fg);
  cursor: pointer;
  flex-shrink: 0;
}

.field__visibility-toggle:focus-visible {
  outline: 2px solid var(--app-focus);
  outline-offset: -4px;
  border-radius: var(--app-radius-field);
}

.field__input {
  flex: 1;
  min-width: 0;
  height: 100%;
  padding: 0 16px;
  border: 0;
  border-radius: 0;
  outline: none;
  font: inherit;
  font-size: 1.0625rem;
  color: var(--app-fg);
  /* Divisor vertical más corto que el alto total */
  background-color: transparent;
  background-image: linear-gradient(var(--app-divider), var(--app-divider));
  background-size: 1.5px 60%;
  background-position: left center;
  background-repeat: no-repeat;
  padding-left: 20px;
}

.field__input::placeholder {
  color: var(--app-fg-placeholder);
}
</style>
