<script setup lang="ts">
import { Calendar } from "lucide-vue-next";
import { useId } from "vue";

defineProps({
  label: { type: String, default: "Fecha de nacimiento" },
  placeholder: { type: String, default: "DD/MM/AAAA" },
});

// Valor en formato DD/MM/AAAA
const model = defineModel({ type: String, default: "" });
const id = useId();

function formatear(valor: string) {
  const d = valor.replace(/\D/g, "").slice(0, 8);
  if (d.length <= 2) return d;
  if (d.length <= 4) return `${d.slice(0, 2)}/${d.slice(2)}`;
  return `${d.slice(0, 2)}/${d.slice(2, 4)}/${d.slice(4)}`;
}

function onInput(e: InputEvent) {
  const target = e.target as HTMLInputElement;
  const formateado = formatear(target.value);

  target.value = formateado;
  model.value = formateado;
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

<style scoped>
.field {
  --navy: #0f1a44;
  --surface: #f1f5fb;
  --border: #dde4f3;
  --divider: #dfe4ee;
  --placeholder: #94a0b8;
  --focus: #3b5bdb;

  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  font-family:
    "Inter",
    system-ui,
    -apple-system,
    "Segoe UI",
    sans-serif;
}

.field__label {
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--navy);
}

.field__control {
  display: flex;
  align-items: center;
  height: 56px;
  background: var(--surface);
  border: 1.5px solid var(--border);
  border-radius: 16px;
  transition:
    border-color 0.15s,
    box-shadow 0.15s;
}

.field__control:focus-within {
  border-color: var(--focus);
  box-shadow: 0 0 0 3px rgb(59 91 219 / 0.18);
}

.field__icon {
  display: grid;
  place-items: center;
  width: 56px;
  height: 100%;
  color: var(--navy);
  flex-shrink: 0;
}

.field__input {
  flex: 1;
  min-width: 0;
  height: 100%;
  border: 0;
  border-radius: 0;
  outline: none;
  font: inherit;
  font-size: 1.0625rem;
  color: var(--navy);
  /* Divisor vertical más corto que el alto total */
  background-color: transparent;
  background-image: linear-gradient(var(--divider), var(--divider));
  background-size: 1.5px 60%;
  background-position: left center;
  background-repeat: no-repeat;
  padding: 0 16px 0 20px;
}

.field__input::placeholder {
  color: var(--placeholder);
}
</style>
