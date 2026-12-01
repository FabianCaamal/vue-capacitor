<script setup lang="ts">
import { kPreloader } from 'konsta/vue'
import { usePageLoading } from '@/composables/usePageLoading'

const { isLoading } = usePageLoading()
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div
        v-if="isLoading"
        class="fixed inset-0 z-9999 flex items-center justify-center bg-black/40 backdrop-blur-sm"
      >
        <kPreloader class="h-10 w-10 text-white" />
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
