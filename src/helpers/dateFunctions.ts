import { isValid, parseISO, differenceInCalendarDays, formatDistanceStrict, format } from 'date-fns'
import { es } from 'date-fns/locale'

const LONG_DATE = "d 'de' MMMM 'de' yyyy"

const formatEs = (date: Date, pattern: string) => format(date, pattern, { locale: es })
const formatLong = (date: Date, withHour: boolean) => {
  return formatEs(date, withHour ? `${LONG_DATE}, h:mm a` : LONG_DATE)
}
const capitalize = (value: string) => value.charAt(0).toLocaleUpperCase('es-MX') + value.slice(1)

const timeFormatter = new Intl.DateTimeFormat('es-MX', {
  hour: 'numeric',
  minute: '2-digit',
  hour12: true,
})

export const dateFunctions = {
  getCurrentDate(withHour = false) {
    return formatLong(new Date(), withHour)
  },
  getFormat(date: string | null, withHour = false) {
    if (!date) return ''
    const dateObj = parseISO(date)
    return isValid(dateObj) ? formatLong(dateObj, withHour) : ''
  },
  getTimeZone() {
    return Intl.DateTimeFormat().resolvedOptions().timeZone
  },
  getEventDetails(date: Date, now = new Date()) {
    return {
      weekday: capitalize(formatEs(date, 'EEEE')),
      day: date.getDate(),
      monthShort: capitalize(formatEs(date, 'MMM').replace('.', '')),
      year: date.getFullYear(),
      longDate: capitalize(formatEs(date, "EEE, d 'de' MMM 'de' yyyy").replace(/\./g, '')),
      time: timeFormatter.format(date),
      days: differenceInCalendarDays(date, now),
      isPast: date < now,
    }
  },
  toIcsDate(date: Date) {
    return format(date, "yyyyMMdd'T'HHmmss")
  },
  sinceTime(date: string, now = new Date()) {
    const dateObj = parseISO(date)
    if (!isValid(dateObj)) return ''

    const days = Math.abs(differenceInCalendarDays(now, dateObj))

    if (days >= 7 && days < 30) {
      const weeks = Math.floor(days / 7)
      const label = weeks === 1 ? 'una semana' : `${weeks} semanas`
      return dateObj <= now ? `hace ${label}` : `en ${label}`
    }

    return formatDistanceStrict(dateObj, now, {
      addSuffix: true,
      locale: es,
      roundingMethod: 'floor',
    })
  },
}
