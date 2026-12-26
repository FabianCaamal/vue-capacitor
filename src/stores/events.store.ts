import { defineStore } from 'pinia'
import type { AppEvento } from '@/models/AppEvento'
import { proximosEventosService } from '@/services/proximosEventosService'

export const useEventsStore = defineStore('events', {
  state: () => ({
    isLoading: false,
    isLoaded: false,
    events: [] as AppEvento[],
  }),
  actions: {
    async fetchEvents() {
      if (this.isLoaded) return

      try {
        this.isLoading = true

        const { data } = await proximosEventosService.getProximos()
        this.events = data
        this.isLoaded = true
      } catch (error) {
        this.isLoading = false
        throw error
      } finally {
        this.isLoading = false
      }
    },
  },
})
