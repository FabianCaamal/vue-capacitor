<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { kApp } from 'konsta/vue'

import GlobalLoader from '@/components/GlobalLoader.vue'
import { useTheme } from '@/composables/useTheme'
import { usePageTransition } from '@/composables/usePageTransition'
import { routesNames } from '@/router/routesNames'
import { useAuthStore } from '@/stores/auth.store'
import { usePreferencesStore } from '@/stores/preferences.store'

const router = useRouter()
const authStore = useAuthStore()
const preferences = usePreferencesStore()
const { isDark } = useTheme()
const { transitionName } = usePageTransition()

onMounted(async () => {
  if (preferences.biometricEnabled || authStore.isAuthenticated) {
    await router.replace({ name: routesNames.loginBiometric })
  }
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
