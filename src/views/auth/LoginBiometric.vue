<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { kButton } from 'konsta/vue'
import { FingerprintPattern, ScanFace } from 'lucide-vue-next'
import { biometricService, type BiometricKind } from '@/native/biometric.native'
import { routesNames } from '@/router/routesNames'
import { useAuthStore } from '@/stores/auth.store'

const $router = useRouter()
const authStore = useAuthStore()

const iconBiometric = {
  face: {
    icon: ScanFace,
    label: 'Face ID',
  },
  fingerprint: {
    icon: FingerprintPattern,
    label: 'Huella dactilar',
  },
  other: {
    icon: FingerprintPattern,
    label: 'biometría',
  },
}

const kind = ref<BiometricKind>('none')
const biometric = computed(() => (kind.value === 'none' ? null : iconBiometric[kind.value]))

async function verifyBiometric() {
  const isVerified = await biometricService.verify()

  if (isVerified) {
    await authStore.login('Angel', 'form.value.password')
    await $router.replace({ name: routesNames.home })
  }
}

onMounted(async () => {
  kind.value = await biometricService.getKind()
})
</script>

<template>
  <div class="flex h-full w-full flex-col gap-2 items-end justify-end">
    <kButton v-if="biometric" rounded class="h-12" @click="verifyBiometric()">
      <component :is="biometric.icon" class="mr-2" /> Ingresar con {{ biometric.label }}
    </kButton>

    <kButton clear rounded @click="$router.replace({ name: routesNames.login })">
      Ingresar con contraseña
    </kButton>
  </div>
</template>
