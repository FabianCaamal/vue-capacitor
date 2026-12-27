import type { AppEvento } from '@/models/AppEvento'
import { dateFunctions } from '@/helpers/dateFunctions'

const LOCALE = 'es-MX'
const SMALL_WORDS = new Set(['de', 'del', 'la', 'las', 'los', 'el', 'y'])

export type EventCalendarData = {
  key: string
  date: Date
  distribuidor: string
  razonSocial: string
  address: string
}

// Converts uppercase names while retaining abbreviations such as DHM, S.A. and C.V.
export function titleCase(text = '') {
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

export function getEventAddress(event: AppEvento) {
  const street = [event.calle, event.noExterior].filter(Boolean).join(' ')
  return [
    street,
    event.noInterior,
    event.colonia,
    event.delegacionMunicipio,
    event.estado,
    event.cp && `C.P. ${event.cp}`,
  ]
    .filter(Boolean)
    .map(titleCase)
    .join(', ')
    .replace('C.p.', 'C.P.')
}

export function getEventShortPlace(event: AppEvento) {
  return [event.colonia, event.estado].filter(Boolean).map(titleCase).join(', ')
}

export function getEventCountdownLabel(days: number) {
  if (days < 0) return 'Evento finalizado'
  if (days === 0) return 'Es hoy'
  if (days === 1) return 'Es mañana'
  return `Faltan ${days} días`
}

export function getEventMapsUrl(razonSocial: string, address: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${razonSocial}, ${address}`,
  )}`
}

export function getEventNativeMapsUrl(
  razonSocial: string,
  address: string,
  platform: 'android' | 'ios',
) {
  const query = encodeURIComponent(`${razonSocial}, ${address}`)
  return platform === 'ios' ? `maps://?q=${query}` : `geo:0,0?q=${query}`
}

export function downloadEventIcs(event: EventCalendarData, durationMinutes = 120) {
  const end = new Date(event.date.getTime() + durationMinutes * 60_000)
  const escapeIcs = (value: string) => value.replace(/([,;])/g, '\\$1').replace(/\n/g, '\\n')
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Eventos de adjudicacion//ES',
    'BEGIN:VEVENT',
    `UID:${event.key}@eventos-adjudicacion`,
    `DTSTAMP:${dateFunctions.toIcsDate(new Date())}`,
    `DTSTART:${dateFunctions.toIcsDate(event.date)}`,
    `DTEND:${dateFunctions.toIcsDate(end)}`,
    `SUMMARY:${escapeIcs(`Evento de adjudicación ${event.distribuidor}`)}`,
    `LOCATION:${escapeIcs(`${event.razonSocial}, ${event.address}`)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ]
  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `evento-adjudicacion-${event.key.slice(0, 10)}.ics`
  link.click()
  URL.revokeObjectURL(url)
}
