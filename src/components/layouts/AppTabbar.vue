<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import { kTabbar, kTabbarLink, kToolbarPane } from 'konsta/vue'
import type { AppTab } from '@/models/AppTab'

defineProps<{ tabs: AppTab[] }>()

const route = useRoute()
const router = useRouter()
</script>

<template>
  <kTabbar labels icons class="fixed bottom-0 left-0">
    <kToolbarPane>
      <kTabbarLink
        v-for="tab in tabs"
        :key="tab.name"
        :active="route.name === tab.name"
        :colors="{ textActiveIos: 'text-(color:--app-tab-active)' }"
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
</template>
