<script setup lang="ts">
import { computed } from 'vue'
import { kBlockTitle, kList, kListItem, kToggle } from 'konsta/vue'
import { LogOut } from 'lucide-vue-next'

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

async function handleLogout() {
  try {
    await authStore.logout()
  } catch {
    window.alert('Se cerró la sesión en este dispositivo, pero no se pudo cerrar en el servidor.')
  }
  await router.push({ name: routesNames.loginPassword })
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

    <kBlockTitle>Cuenta</kBlockTitle>
    <kList strong inset>
      <kListItem link @click="handleLogout">
        <template #media>
          <div
            class="flex h-9 w-9 items-center justify-center rounded-full bg-red-50 text-red-600 dark:bg-red-950/50 dark:text-red-400"
          >
            <LogOut :size="18" :stroke-width="2" />
          </div>
        </template>

        <template #title>
          <div class="flex flex-col">
            <span class="font-semibold text-red-600 dark:text-red-400">Cerrar sesión</span>
            <span class="text-fg-muted text-xs">Salir de tu cuenta en este dispositivo</span>
          </div>
        </template>
      </kListItem>
    </kList>
  </div>
</template>
