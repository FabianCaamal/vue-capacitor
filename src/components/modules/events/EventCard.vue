<script setup lang="ts">
import { computed } from 'vue'
import { kBadge, kBlockTitle, kButton, kCard } from 'konsta/vue'
import { Building2, ChevronRightIcon, Clock, MapPin } from 'lucide-vue-next'
import { dateFunctions } from '@/helpers/dateFunctions'
import {
  downloadEventIcs,
  getEventAddress,
  getEventCountdownLabel,
  getEventMapsUrl,
  getEventShortPlace,
  titleCase,
} from '@/helpers/eventFunctions'
import type { AppEvento } from '@/models/AppEvento'

const props = defineProps<{
  events?: AppEvento[]
  durationMinutes?: number
  includePast?: boolean
}>()

const emit = defineEmits<{ select: [event: AppEvento] }>()

const normalized = computed(() => {
  const now = new Date()
  return (props.events ?? [])
    .map((e) => {
      const date = new Date(e.fechaEvento)
      const details = dateFunctions.getEventDetails(date, now)
      return {
        raw: e,
        key: e.fechaEvento,
        date,
        distribuidor: titleCase(e.distribuidor),
        razonSocial: titleCase(e.razonSocial),
        address: getEventAddress(e),
        shortPlace: getEventShortPlace(e),
        ...details,
      }
    })
    .filter((e) => props.includePast || !e.isPast)
    .sort((a, b) => a.date.getTime() - b.date.getTime())
})

const featured = computed(() => normalized.value[0] ?? null)
const others = computed(() => normalized.value.slice(1))
</script>

<template>
  <section class="space-y-5 text-fg" aria-label="Eventos de adjudicación">
    <kCard
      v-if="featured"
      content-wrap-padding="p-5"
      class="m-0! rounded-xl! border border-accent! bg-surface! text-fg"
    >
      <header class="flex flex-wrap items-center justify-between gap-2">
        <kBadge :colors="{ bg: 'bg-accent', text: 'text-white' }" class="rounded-lg px-3! text-xs">
          Próximo evento · {{ featured.distribuidor }}
        </kBadge>
        <span class="inline-flex items-center gap-1 text-[13px] text-fg-muted">
          {{ getEventCountdownLabel(featured.days) }}
        </span>
      </header>

      <div class="my-4 flex flex-wrap items-center gap-5">
        <div
          class="flex min-w-21 flex-col items-center rounded-lg bg-surface-muted px-2 py-3"
          aria-hidden="true"
        >
          <span class="text-[13px] text-fg-muted">{{ featured.weekday }}</span>
          <span class="text-[40px] leading-[1.1] font-medium">{{ featured.day }}</span>
          <span class="text-sm font-medium">{{ featured.monthShort }} {{ featured.year }}</span>
        </div>

        <div class="min-w-55 flex-1">
          <h2 class="mb-1.5 text-lg font-medium">Evento de adjudicación</h2>
          <p class="sr-only">
            {{ featured.weekday }} {{ featured.day }} de {{ featured.monthShort }} de
            {{ featured.year }}
          </p>
          <ul class="grid list-none gap-1 p-0 text-[13px] text-fg-muted">
            <li class="flex items-start gap-2">
              <Clock class="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{{ featured.time }}</span>
            </li>
            <li class="flex items-start gap-2">
              <Building2 class="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{{ featured.razonSocial }}</span>
            </li>
            <li class="flex items-start gap-2">
              <MapPin class="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{{ featured.address }}</span>
            </li>
          </ul>
        </div>
      </div>

      <footer class="flex flex-wrap gap-2">
        <kButton
          :href="getEventMapsUrl(featured.razonSocial, featured.address)"
          target="_blank"
          rel="noopener noreferrer"
          outline
          inline
          class="m-0! rounded-lg! border-line! px-3.5! text-fg!"
        >
          Cómo llegar
          <span class="sr-only">(se abre en una pestaña nueva)</span>
        </kButton>
        <kButton
          outline
          inline
          class="m-0! rounded-lg! border-line! px-3.5! text-fg!"
          @click="downloadEventIcs(featured, props.durationMinutes ?? 120)"
        >
          Agregar al calendario
        </kButton>
      </footer>
    </kCard>

    <template v-if="others.length">
      <kBlockTitle>Más adelante</kBlockTitle>

      <div class="grid list-none grid-cols-2 gap-3 p-0 mt-3">
        <kCard
          v-for="ev in others"
          :key="ev.key"
          component="li"
          content-wrap-padding="p-3"
          class="m-0! rounded-xl! border! border-line! bg-surface! text-fg!"
        >
          <div class="flex items-center justify-between gap-3">
            <div class="min-w-0">
              <p class="text-[15px] font-medium">{{ ev.longDate }}</p>
              <p class="text-[13px] text-fg-muted">{{ ev.time }} · {{ ev.shortPlace }}</p>
            </div>
            <kButton
              outline
              inline
              class="m-0! h-9! w-9! min-w-9! rounded-lg! border-line! p-0! text-fg!"
              type="button"
              :aria-label="`Ver detalles del ${ev.longDate}`"
              @click="emit('select', ev.raw)"
            >
              <ChevronRightIcon :size="15" aria-hidden="true" />
            </kButton>
          </div>
        </kCard>
      </div>
    </template>

    <kCard
      v-if="!featured"
      content-wrap-padding="p-6"
      class="m-0! rounded-xl! border! border-dashed! border-line! bg-surface! text-center! text-fg-muted!"
    >
      No hay eventos de adjudicación programados por el momento.
    </kCard>
  </section>
</template>
