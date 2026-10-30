<script setup lang="ts">
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { kPage, kNavbar, kTabbar, kTabbarLink, kToolbarPane } from "konsta/vue";
import { House, CreditCard, FileText, Settings } from "lucide-vue-next";
import { routesNames } from "@/router/routesNames";

const route = useRoute();
const router = useRouter();

const tabs = [
  { name: routesNames.home, hideHeader: true, label: "Inicio", icon: House },
  { name: routesNames.myPayments, label: "Mis pagos", icon: CreditCard },
  { name: routesNames.accountStatus, label: "Estado", icon: FileText },
  { name: routesNames.settings, label: "Ajustes", icon: Settings },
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
        <template v-for="tab in tabs" :key="tab.name">
          <kTabbarLink
            :active="route.name === tab.name"
            :label="tab.label"
            class="max-w-96!"
            @click="router.push({ name: tab.name })"
          >
            <template #icon>
              <component :is="tab.icon" />
            </template>
          </kTabbarLink>
        </template>
      </kToolbarPane>
    </kTabbar>

    <div class="mb-safe-23!">
      <RouterView />
    </div>
  </kPage>
</template>
