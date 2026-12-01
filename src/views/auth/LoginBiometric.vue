<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { kButton, kDialog, kDialogButton, kPreloader } from 'konsta/vue'
import { biometricService, type BiometricKind } from '@/native/biometric.native'
import { routesNames } from '@/router/routesNames'
import { useAuthStore } from '@/stores/auth.store'
import { biometricMap } from '@/utils/biometricMap'
import { awaitFunction } from '@/helpers/awaitFunction'

const $router = useRouter()
const authStore = useAuthStore()

const isLoading = ref(false)
const alertErrorOpened = ref(false)
const alertManyAttemptsOpened = ref(false)

const attemptErrors = ref(1)
const kind = ref<BiometricKind>('none')

const biometric = computed(() => biometricMap.face)

async function verifyBiometric() {
  try {
    isLoading.value = true

    await awaitFunction()

    if (kind.value === 'none') {
      throw new Error('No biometric method available')
    }

    const isVerified = await biometricService.verify()

    if (isVerified) {
      await authStore.login('Angel', 'form.value.password')
      await $router.replace({ name: routesNames.home })
    }
  } catch (error) {
    processError(error)
  } finally {
    isLoading.value = false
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
  $router.replace({ name: routesNames.login })
}

onMounted(async () => {
  kind.value = await biometricService.getKind()
})
</script>

<template>
  <div class="flex h-full w-full flex-col gap-4 items-end justify-end pb-5">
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

    <kButton v-if="biometric" rounded class="h-14" @click="verifyBiometric()">
      <kPreloader v-if="isLoading" class="text-white w-5 h-5" />

      <template v-else>
        <component :is="biometric.icon" class="mr-2" />
        <span>Ingresar con {{ biometric.label }}</span>
      </template>
    </kButton>

    <kButton clear rounded @click="redirectToPassword"> Ingresar con contraseña </kButton>
  </div>
</template>
