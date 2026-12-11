<script setup lang="ts">
import { ref, computed, useId } from 'vue'
import { useRegisterStore } from '@/stores/register.store'
import { Check, User, X } from 'lucide-vue-next'
import { passwordRules, regexes } from '@/utils/regexes'
import { PasswordInput, TextInput } from '@/components/core'

const passwordRequirementsId = useId()
const passwordMismatchId = useId()

const registerStore = useRegisterStore()

const showPasswordRequirements = ref(false)
const isLoading = ref(false)
const formRegister = ref({
  username: '',
  password: '',
  confirmPassword: '',
})

const isDiffPassword = computed(() => {
  const { password, confirmPassword } = formRegister.value
  return !!confirmPassword && password !== confirmPassword
})
const isValidPassword = computed(() => regexes.password.test(formRegister.value.password))
const passwordRequirements = computed(() => [
  { label: 'Una letra mayúscula', met: passwordRules.uppercase.test(formRegister.value.password) },
  { label: 'Un carácter especial', met: passwordRules.special.test(formRegister.value.password) },
  { label: 'Al menos 8 caracteres', met: passwordRules.length.test(formRegister.value.password) },
])
const disabledBtn = computed(() => {
  const { username, confirmPassword } = formRegister.value
  return !username || !isValidPassword.value || !confirmPassword || isDiffPassword.value
})

function onPasswordFocusOut(event: FocusEvent) {
  if (
    event.currentTarget instanceof HTMLElement &&
    event.relatedTarget instanceof Node &&
    event.currentTarget.contains(event.relatedTarget)
  ) {
    return
  }
  showPasswordRequirements.value = false
}
async function submitForm() {
  try {
    isLoading.value = true
    const { username, password } = formRegister.value
    await registerStore.register(username, password)
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div class="auth-form__intro">
    <h1>Registro</h1>
    <p>Completa el formulario para crear tu cuenta.</p>
  </div>

  <div class="auth-form__fields">
    <TextInput
      :model-value="formRegister.username"
      @update:model-value="(val) => (formRegister.username = val.trim())"
      label="Usuario"
      placeholder="Usuario"
      :icon="User"
    />

    <div class="relative" @focusin="showPasswordRequirements = true" @focusout="onPasswordFocusOut">
      <PasswordInput
        v-model="formRegister.password"
        label="Contraseña"
        placeholder="Contraseña"
        autocomplete="new-password"
        :described-by="passwordRequirementsId"
        :invalid="!!formRegister.password && !isValidPassword"
      />
      <div
        :id="passwordRequirementsId"
        v-show="showPasswordRequirements"
        class="pointer-events-none absolute bottom-full left-0 z-10 mb-2 w-full rounded-field border border-line bg-surface p-3 text-sm text-fg shadow-lg"
      >
        <p class="mb-2 font-semibold">Tu contraseña debe incluir:</p>
        <ul class="space-y-1">
          <li
            v-for="requirement in passwordRequirements"
            :key="requirement.label"
            class="flex items-center gap-2"
          >
            <component
              :is="requirement.met ? Check : X"
              :size="18"
              :class="requirement.met ? 'text-success' : 'text-red-400'"
              aria-hidden="true"
            />
            <span>{{ requirement.label }}</span>
            <span class="sr-only">{{ requirement.met ? ' (cumplido)' : ' (pendiente)' }}</span>
          </li>
        </ul>
      </div>
    </div>

    <div class="relative mb-4">
      <PasswordInput
        v-model="formRegister.confirmPassword"
        label="Confirmar contraseña"
        placeholder="Confirmar contraseña"
        autocomplete="new-password"
        :invalid="isDiffPassword"
        :described-by="isDiffPassword ? passwordMismatchId : undefined"
      />
      <p
        v-if="!isDiffPassword"
        :id="passwordMismatchId"
        class="absolute -bottom-2 text-sm text-red-400"
        role="alert"
      >
        Las contraseñas no coinciden.
      </p>
    </div>

    <button class="auth-form__submit" :disabled="disabledBtn" @click="submitForm()">
      Registrarse
    </button>
  </div>
</template>
