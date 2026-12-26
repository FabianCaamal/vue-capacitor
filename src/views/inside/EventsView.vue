<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { kNavbar, kNavbarBackLink, kPage } from 'konsta/vue'
import { proximosEventosService } from '@/services/proximosEventosService'
import type { AppEvento } from '@/models/AppEvento'
import EventCard from '@/components/modules/events/EventCard.vue'

const nextEvents = ref<AppEvento[]>([])

onMounted(async () => {
  const response = await proximosEventosService.getProximos()

  console.log(response.data)
  nextEvents.value = response.data
})
</script>

<template>
  <kPage>
    <kNavbar title="Próximos eventos" class="top-0 sticky">
      <template #left>
        <kNavbarBackLink text="Back" @click="() => $router.back()" />
      </template>
    </kNavbar>

    <div class="p-4">
      <EventCard :events="nextEvents" :duration-minutes="120" />
    </div>
  </kPage>
</template>
