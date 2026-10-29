<script setup lang="ts">
import { computed, h, type FunctionalComponent } from "vue";
import { useRoute, useRouter } from "vue-router";
import { kPage, kNavbar, kTabbar, kTabbarLink, kToolbarPane } from "konsta/vue";

const route = useRoute();
const router = useRouter();

const HomeIcon: FunctionalComponent = () =>
  h("svg", { class: "size-7", viewBox: "0 0 24 24", fill: "currentColor" }, [
    h("path", { d: "M12 3 2 12h3v8h5v-6h4v6h5v-8h3z" }),
  ]);

const PaymentsIcon: FunctionalComponent = () =>
  h("svg", { class: "size-7", viewBox: "0 0 24 24", fill: "currentColor" }, [
    h("path", {
      d: "M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2m0 14H4v-6h16zm0-10H4V6h16z",
    }),
  ]);

const tabs = [
  { name: "home", label: "Inicio", icon: HomeIcon },
  { name: "my-payments", label: "Mis pagos", icon: PaymentsIcon },
];

const title = computed(() => (route.meta.title as string | undefined) ?? "Mi aplicación");
</script>

<template>
  <k-page class="pb-safe-24">
    <k-navbar :title="title" />

    <k-tabbar labels icons class="fixed bottom-0 left-0">
      <k-toolbar-pane>
        <k-tabbar-link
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
        </k-tabbar-link>
      </k-toolbar-pane>
    </k-tabbar>

    <RouterView />
  </k-page>
</template>
