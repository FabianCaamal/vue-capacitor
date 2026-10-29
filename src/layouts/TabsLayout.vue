<script setup lang="ts">
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { kPage, kNavbar, kTabbar, kTabbarLink, kToolbarPane } from "konsta/vue";
import { House, CreditCard, FileText, Settings } from "lucide-vue-next";

const route = useRoute();
const router = useRouter();

const tabs = [
  { name: "home", label: "Inicio", icon: House },
  { name: "my-payments", label: "Mis pagos", icon: CreditCard },
  { name: "account-status", label: "Estado", icon: FileText },
  { name: "settings", label: "Configuración", icon: Settings },
];

const title = computed(() => (route.meta.title as string | undefined) ?? "Mi aplicación");
</script>

<template>
  <kPage class="pb-safe-24">
    <kNavbar :title="title" />

    <kTabbar labels icons class="fixed bottom-0 left-0">
      <kToolbarPane>
        <kTabbarLink
          v-for="tab in tabs"
          :key="tab.name"
          :active="route.name === tab.name"
          :label="tab.label"
          class="max-w-96!"
          @click="router.push({ name: tab.name })"
        >
          <template #icon>
            <component :is="tab.icon" />
          </template>
        </kTabbarLink>
      </kToolbarPane>
    </kTabbar>

    <RouterView />
  </kPage>
</template>
