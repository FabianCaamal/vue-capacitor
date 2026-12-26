import { defineStore } from 'pinia'
import type { AppEvento } from '@/models/AppEvento'

export const useEventsStore = defineStore('events', {
  state: () => ({
    events: [] as AppEvento[],
  }),
  actions: {
    setEvents(events: AppEvento[]) {
      this.events = events
    },
  },
})
