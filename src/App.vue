<script setup lang="ts">
import { onMounted } from 'vue'
import { biometricService } from '@/native/biometric.native'
import { useRouter } from 'vue-router'
import { kApp } from 'konsta/vue'

import { useTheme } from '@/composables/useTheme'
import { usePageTransition } from '@/composables/usePageTransition'
import { routesNames } from '@/router/routesNames'
import { useAuthStore } from '@/stores/auth.store'
import { usePreferencesStore } from '@/stores/preferences.store'
import GlobalLoader from '@/components/layouts/GlobalLoader.vue'
import { usePageLoading } from './composables/usePageLoading'

const router = useRouter()
const authStore = useAuthStore()
const preferences = usePreferencesStore()
const pageLoading = usePageLoading()
const { isDark } = useTheme()
const { transitionName } = usePageTransition()

onMounted(async () => {
  pageLoading.show()

  preferences.biometricAvailable = await biometricService.isAvailable()

  if (preferences.biometricEnabled || authStore.isAuthenticated) {
    await router.replace({
      name: preferences.biometricAvailable ? routesNames.loginBiometric : routesNames.loginPassword,
    })
  }
  pageLoading.hide()
})
</script>

<template>
  <kApp theme="ios" :dark="isDark" safe-areas class="overflow-x-clip">
    <RouterView v-slot="{ Component }">
      <Transition :name="transitionName('back')" mode="out-in">
        <component :is="Component" />
      </Transition>
    </RouterView>

    <GlobalLoader />
  </kApp>
</template>
