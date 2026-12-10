<script setup lang="ts">
import { Motion } from 'motion-v'
import { Check } from 'lucide-vue-next'
</script>

<template>
  <Motion
    class="flex flex-col items-center justify-center gap-4 py-10 text-center"
    :initial="{ opacity: 0, y: 16 }"
    :animate="{ opacity: 1, y: 0 }"
    :transition="{ duration: 0.4 }"
  >
    <Motion
      class="grid h-24 w-24 place-items-center rounded-full bg-check-soft text-check"
      :initial="{ scale: 0 }"
      :animate="{ scale: 1 }"
      :transition="{ type: 'spring', stiffness: 260, damping: 16, delay: 0.1 }"
    >
      <Motion
        as="span"
        :initial="{ scale: 0, rotate: -45 }"
        :animate="{ scale: 1, rotate: 0 }"
        :transition="{ type: 'spring', stiffness: 300, damping: 14, delay: 0.35 }"
      >
        <Check :size="48" :stroke-width="3" class="text-white" />
      </Motion>
    </Motion>

    <Motion
      :initial="{ opacity: 0, y: 8 }"
      :animate="{ opacity: 1, y: 0 }"
      :transition="{ duration: 0.4, delay: 0.5 }"
    >
      <h1 class="text-3xl font-bold text-fg">¡Inicio de sesión exitoso!</h1>
      <p class="text-fg-muted">Redirigiendo a tu inicio...</p>
    </Motion>
  </Motion>
</template>
