<script setup lang="ts">
import { kApp } from "konsta/vue";

import { useTheme } from "@/composables/useTheme";

const { isDark } = useTheme();
</script>

<template>
  <kApp theme="ios" :dark="isDark" safe-areas>
    <RouterView />
  </kApp>
</template>
