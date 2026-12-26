<script setup lang="ts">
import { computed } from 'vue'
import { kBadge, kBlockTitle, kButton, kCard } from 'konsta/vue'
import { Building2, ChevronRightIcon, Clock, MapPin } from 'lucide-vue-next'
import type { AppEvento } from '@/models/AppEvento'

const props = defineProps<{
  events?: AppEvento[]
  durationMinutes?: number
  includePast?: boolean
}>()

const emit = defineEmits<{ select: [event: AppEvento] }>()

const LOCALE = 'es-MX'
const SMALL_WORDS = new Set(['de', 'del', 'la', 'las', 'los', 'el', 'y'])

const normalized = computed(() => {
  const now = new Date()
  return (props.events ?? [])
    .map((e) => {
      const date = new Date(e.fechaEvento)
      return {
        raw: e,
        key: e.fechaEvento,
        date,
        distribuidor: titleCase(e.distribuidor),
        razonSocial: titleCase(e.razonSocial),
        address: addressOf(e),
        shortPlace: shortPlaceOf(e),
        weekday: capitalize(fmt({ weekday: 'long' }).format(date)),
        day: date.getDate(),
        monthShort: capitalize(fmt({ month: 'short' }).format(date).replace('.', '')),
        year: date.getFullYear(),
        longDate: capitalize(
          fmt({ weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
            .format(date)
            .replace(/\./g, ''),
        ),
        time: fmt({ hour: 'numeric', minute: '2-digit', hour12: true }).format(date),
        days: daysUntil(date),
        isPast: date < now,
      }
    })
    .filter((e) => props.includePast || !e.isPast)
    .sort((a, b) => a.date.getTime() - b.date.getTime())
})

const featured = computed(() => normalized.value[0] ?? null)
const others = computed(() => normalized.value.slice(1))

type NormalizedEvent = (typeof normalized.value)[number]

// "ÁLVARO OBREGÓN" -> "Álvaro Obregón"; conserva siglas (DHM, S.A., C.V., C)
function titleCase(text = '') {
  return text
    .split(' ')
    .map((word, i) => {
      const letters = word.replace(/[^\p{L}]/gu, '')
      if (!letters) return word
      const isAcronym = word.includes('.') || !/[aeiouáéíóú]/i.test(letters)
      if (isAcronym) return word
      const lower = word.toLocaleLowerCase(LOCALE)
      if (i > 0 && SMALL_WORDS.has(lower)) return lower
      return lower.charAt(0).toLocaleUpperCase(LOCALE) + lower.slice(1)
    })
    .join(' ')
}
function capitalize(s: string) {
  return s.charAt(0).toLocaleUpperCase(LOCALE) + s.slice(1)
}
function fmt(opts: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat(LOCALE, opts)
}
function addressOf(e: AppEvento) {
  const street = [e.calle, e.noExterior].filter(Boolean).join(' ')
  return [street, e.noInterior, e.colonia, e.delegacionMunicipio, e.estado, e.cp && `C.P. ${e.cp}`]
    .filter(Boolean)
    .map(titleCase)
    .join(', ')
    .replace('C.p.', 'C.P.')
}
function shortPlaceOf(e: AppEvento) {
  return [e.colonia, e.estado].filter(Boolean).map(titleCase).join(', ')
}
function daysUntil(date: Date) {
  const start = new Date()
  start.setHours(0, 0, 0, 0)
  const target = new Date(date)
  target.setHours(0, 0, 0, 0)
  return Math.round((target.getTime() - start.getTime()) / 86_400_000)
}
function countdownLabel(days: number) {
  if (days < 0) return 'Evento finalizado'
  if (days === 0) return 'Es hoy'
  if (days === 1) return 'Es mañana'
  return `Faltan ${days} días`
}
function toIcsDate(d: Date) {
  const p = (n: number) => String(n).padStart(2, '0')
  return (
    `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}` +
    `T${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`
  )
}
const escapeIcs = (s: string) => s.replace(/([,;])/g, '\\$1').replace(/\n/g, '\\n')
const mapsUrl = (ev: NormalizedEvent) => {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${ev.razonSocial}, ${ev.address}`,
  )}`
}
function downloadIcs(ev: NormalizedEvent) {
  const end = new Date(ev.date.getTime() + (props?.durationMinutes ?? 120) * 60_000)
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Eventos de adjudicacion//ES',
    'BEGIN:VEVENT',
    `UID:${ev.key}@eventos-adjudicacion`,
    `DTSTAMP:${toIcsDate(new Date())}`,
    `DTSTART:${toIcsDate(ev.date)}`,
    `DTEND:${toIcsDate(end)}`,
    `SUMMARY:${escapeIcs(`Evento de adjudicación ${ev.distribuidor}`)}`,
    `LOCATION:${escapeIcs(`${ev.razonSocial}, ${ev.address}`)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ]
  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `evento-adjudicacion-${ev.key.slice(0, 10)}.ics`
  a.click()
  URL.revokeObjectURL(url)
}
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
          {{ countdownLabel(featured.days) }}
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
          :href="mapsUrl(featured)"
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
          @click="downloadIcs(featured)"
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
