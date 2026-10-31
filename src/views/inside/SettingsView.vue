<script setup lang="ts">
import { computed } from 'vue'
import { kBlock, kBlockTitle, kButton, kList, kListItem, kToggle } from 'konsta/vue'

import { useRouter } from 'vue-router'
import { useTheme } from '@/composables/useTheme'
import { routesNames } from '@/router/routesNames'
import { useAuthStore } from '@/stores/auth.store'
import { usePreferencesStore } from '@/stores/preferences.store'

const router = useRouter()
const authStore = useAuthStore()
const preferencesStore = usePreferencesStore()
const { isDark } = useTheme()

const darkMode = computed({
  get: () => isDark.value,
  set: (enabled: boolean) => preferencesStore.setTheme(enabled ? 'dark' : 'light'),
})

function handleLogout() {
  preferencesStore.setPageTransition('zoom')
  authStore.logout()
  router.push({ name: routesNames.login })
}
</script>

<template>
  <div class="mx-auto w-full max-w-3xl">
    <kBlockTitle>Apariencia</kBlockTitle>
    <kList strong inset>
      <kListItem title="Modo oscuro" footer="Activa el tema oscuro con un switch.">
        <template #after>
          <kToggle
            :checked="darkMode"
            @change="darkMode = ($event.target as HTMLInputElement).checked"
          />
        </template>
      </kListItem>
      <kListItem
        title="Tema actual"
        :after="isDark ? 'Oscuro' : 'Claro'"
        footer="El switch reemplaza la selección manual de tema."
      />
    </kList>

    <kBlockTitle>Preferencias</kBlockTitle>
    <kList strong inset>
      <kListItem title="Idioma" :after="preferencesStore.language.toUpperCase()" />
      <kListItem title="Transición" :after="preferencesStore.pageTransition" />
    </kList>

    <kBlock class="pt-2">
      <kButton outline rounded class="k-color-brand-red" @click="handleLogout">
        Cerrar sesión
      </kButton>
    </kBlock>
  </div>
</template>
