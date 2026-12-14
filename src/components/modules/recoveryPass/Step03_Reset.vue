<script setup lang="ts">
import { ref, computed, useId } from 'vue'
import { useRouter } from 'vue-router'
import { kDialog, kDialogButton, kPreloader } from 'konsta/vue'
import { Check, CheckCircleIcon, X } from 'lucide-vue-next'
import { passwordRules } from '@/utils/regexes'
import { AlertError, PasswordInput } from '@/components/core'
import { routesNames } from '@/router/routesNames'
import { getApiErrorMessage } from '@/helpers/getApiError'
import { useRecoveryPassStore } from '@/stores/recoveryPass.store'

const $router = useRouter()
const recoveryStore = useRecoveryPassStore()
const passwordMismatchId = useId()
const passwordRequirementsId = useId()

const showPasswordRequirements = ref(false)
const isLoading = ref(false)
const showSuccess = ref(false)
const formRegister = ref({
  password: '',
  confirmPassword: '',
})
const alertError = ref({
  show: false,
  message: '',
})

const isDiffPassword = computed(() => {
  const { password, confirmPassword } = formRegister.value
  return password !== confirmPassword
})
const isValidPassword = computed(() => {
  return passwordRequirements.value.every((requirement) => requirement.met)
})
const passwordRequirements = computed(() => [
  {
    label: 'Iniciar con una letra mayúscula',
    met: passwordRules.uppercase.test(formRegister.value.password),
  },
  {
    label:
      'Un carácter especial: cualquier carácter que no sea letra, número ni espacio en blanco (por ejemplo: ! @ # $ %)',
    met: passwordRules.special.test(formRegister.value.password),
  },
  { label: 'Al menos 8 caracteres', met: passwordRules.length.test(formRegister.value.password) },
])
const disabledBtn = computed(() => {
  const { confirmPassword } = formRegister.value
  return !isValidPassword.value || !confirmPassword || isDiffPassword.value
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
function onClose() {
  showSuccess.value = false
}
async function submitForm() {
  try {
    isLoading.value = true

    await recoveryStore.resetPassword(formRegister.value.password)

    showSuccess.value = true
  } catch (error) {
    alertError.value = {
      show: true,
      message: getApiErrorMessage(error),
    }
  } finally {
    isLoading.value = false
  }
}
function onRedirectToLogin() {
  $router.replace({ name: routesNames.login })
  recoveryStore.$reset()
}
</script>

<template>
  <div>
    <AlertError v-model="alertError.show" :message="alertError.message" />

    <kDialog v-model:opened="showSuccess" @backdropclick="onClose">
      <template #title>
        <div
          class="flex w-full flex-col items-center gap-3 px-2 pt-2 text-center"
          role="status"
          aria-live="polite"
        >
          <span
            class="flex h-16 w-16 items-center justify-center rounded-full bg-success-soft text-success"
          >
            <CheckCircleIcon :size="34" aria-hidden="true" />
          </span>
          <span class="text-xl font-bold text-fg">Contraseña actualizada</span>
        </div>
      </template>

      <p class="px-2 text-center text-base leading-6 text-fg-muted">
        Tu contraseña se actualizó correctamente. Ya puedes iniciar sesión con tu nueva contraseña.
      </p>

      <template #buttons>
        <kDialogButton strong @click="onRedirectToLogin"> Iniciar sesión </kDialogButton>
      </template>
    </kDialog>

    <div class="auth-form__intro">
      <h1>Actualizar contraseña</h1>
      <p>Completa el formulario para actualizar tu contraseña.</p>
    </div>

    <div class="auth-form__fields">
      <div
        class="relative"
        @focusin="showPasswordRequirements = true"
        @focusout="onPasswordFocusOut"
      >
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
          <p class="mb-2 font-semibold">Tu contraseña debe cumplir lo siguiente:</p>
          <ul class="space-y-1">
            <li
              v-for="requirement in passwordRequirements"
              :key="requirement.label"
              class="flex items-center gap-2"
            >
              <component
                :is="requirement.met ? Check : X"
                :size="17"
                :class="requirement.met ? 'text-success' : 'text-red-400'"
                class="w-7"
                aria-hidden="true"
              />
              <span class="flex-1">{{ requirement.label }}</span>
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
          v-if="isDiffPassword && formRegister.confirmPassword"
          :id="passwordMismatchId"
          class="absolute -bottom-2 text-sm text-red-400"
          role="alert"
        >
          Las contraseñas no coinciden.
        </p>
      </div>

      <button class="auth-form__submit" :disabled="disabledBtn" @click="submitForm()">
        {{ isLoading ? 'Cargando...' : 'Actualizar' }}
        <kPreloader v-if="isLoading" class="w-4 h-4 text-white" />
      </button>
    </div>
  </div>
</template>
