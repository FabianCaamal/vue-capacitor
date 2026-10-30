<script setup lang="ts">
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { kPage, kNavbar, kTabbar, kTabbarLink, kToolbarPane } from "konsta/vue";
import { House, CreditCard, FileText, Settings } from "lucide-vue-next";

const route = useRoute();
const router = useRouter();

const tabs = [
  { name: "home", hideHeader: true, label: "Inicio", icon: House },
  { name: "my-payments", label: "Mis pagos", icon: CreditCard },
  { name: "account-status", label: "Estado", icon: FileText },
  { name: "settings", label: "Configuración", icon: Settings },
];

const tabSelected = computed(() => {
  return tabs.find((t) => t.name === route.name);
});
</script>

<template>
  <kPage class="p-safe-24">
    <kNavbar v-if="!tabSelected?.hideHeader" :title="tabSelected?.label" />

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
