<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { kButton, kDialog, kDialogButton } from 'konsta/vue'
import { usePageLoading } from '@/composables/usePageLoading'
import { biometricService, type BiometricKind } from '@/native/biometric.native'
import { routesNames } from '@/router/routesNames'
import { useAuthStore } from '@/stores/auth.store'
import { biometricMap } from '@/utils/biometricMap'
import { awaitFunction } from '@/helpers/awaitFunction'
import SuccessMessage from '@/components/modules/login/SuccessMessage.vue'

const $router = useRouter()
const authStore = useAuthStore()
const pageLoading = usePageLoading()

const SUCCESS_DISPLAY_MS = 1600

const alertErrorOpened = ref(false)
const alertManyAttemptsOpened = ref(false)
const isSuccess = ref(false)
const attemptErrors = ref(1)
const kindBiometric = ref<BiometricKind>('none')

const biometric = computed(() => biometricMap[kindBiometric.value])
const disabledBtn = computed(() => pageLoading.isLoading.value)

async function verifyBiometric() {
  try {
    pageLoading.show()

    if (kindBiometric.value === 'none') {
      await awaitFunction()
      throw new Error('No biometric method available')
    }

    const isVerified = await biometricService.verify()
    if (!isVerified) return

    // Sin backend: se reenvía el usuario guardado; luego se reemplazará por token/credencial segura
    await authStore.login({
      username: authStore.username,
      password: '',
      captcha: 'captchaToken.value',
    })

    pageLoading.hide()
    isSuccess.value = true
    await awaitFunction(SUCCESS_DISPLAY_MS)

    await $router.replace({ name: routesNames.home })
  } catch (error) {
    processError(error)
  } finally {
    pageLoading.hide()
  }
}
function processError(error: unknown) {
  console.error(JSON.stringify(error))
  console.error('Biometric verification failed')

  if (attemptErrors.value >= 3) {
    alertManyAttemptsOpened.value = true
    return
  }

  alertErrorOpened.value = true
  attemptErrors.value++
}
function redirectToPassword() {
  $router.replace({ name: routesNames.loginPassword })
}

onMounted(async () => {
  kindBiometric.value = await biometricService.getKind()
})
</script>

<template>
  <SuccessMessage v-if="isSuccess" />

  <div v-else class="flex h-full w-full flex-col gap-4 items-end justify-end pb-5">
    <kDialog :opened="alertErrorOpened">
      <template #title>Oops</template>

      <span> Ha ocurrido un error al verificar la biometría. Por favor, inténtalo de nuevo. </span>

      <template #buttons>
        <kDialogButton strong @click="alertErrorOpened = false"> Reintentar </kDialogButton>
      </template>
    </kDialog>

    <kDialog :opened="alertManyAttemptsOpened">
      <template #title>Demasiados intentos</template>

      <span>
        Has alcanzado el número máximo de intentos fallidos. Usa la contraseña para ingresar.
      </span>

      <template #buttons>
        <kDialogButton strong @click="redirectToPassword"> Usar contraseña </kDialogButton>
      </template>
    </kDialog>

    <kButton
      v-if="biometric && biometric.icon"
      :disabled="disabledBtn"
      rounded
      class="h-14"
      @click="verifyBiometric()"
    >
      <component :is="biometric.icon" class="mr-2" />
      <span>Ingresar con {{ biometric.label }}</span>
    </kButton>

    <kButton clear rounded @click="redirectToPassword"> Ingresar con contraseña </kButton>
  </div>
</template>
