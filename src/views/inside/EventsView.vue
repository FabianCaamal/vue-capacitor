<script setup lang="ts">
import { onMounted } from 'vue'
import { useEventsStore } from '@/stores/events.store'
import { kNavbar, kNavbarBackLink, kPage, kPreloader } from 'konsta/vue'
import EventCard from '@/components/modules/events/EventCard.vue'

const eventsStore = useEventsStore()

onMounted(() => {
  eventsStore.fetchEvents()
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
      <div v-if="eventsStore.isLoading" class="flex justify-center items-center h-96">
        <kPreloader />
      </div>

      <div v-else-if="eventsStore.events.length === 0" class="text-center">
        No events available.
      </div>
      <EventCard v-else :events="eventsStore.events" :duration-minutes="120" />
    </div>
  </kPage>
</template>
