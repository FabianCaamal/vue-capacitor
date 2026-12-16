import { format } from 'date-fns-tz'
import {
  isValid,
  parseISO,
  compareAsc,
  differenceInCalendarDays,
  formatDistanceToNowStrict,
} from 'date-fns'
import { es } from 'date-fns/locale'

const config = {
  timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  locale: es,
}

export const dateFunctions = {
  getCurrentDate(withHour = false) {
    const dateFormat = "d 'de' MMMM 'de' yyyy" + (withHour ? ', h:mm a' : '')
    return format(new Date(), dateFormat, config)
  },
  getFormat(date: string | null, withHour = false) {
    if (!date) return ''

    const dateFormat = "d 'de' MMMM 'del' yyyy" + (withHour ? ', h:mm a' : '')
    const dateObj = date ? parseISO(date) : new Date()

    return format(dateObj, dateFormat, config)
  },
  getTimeZone() {
    return Intl.DateTimeFormat().resolvedOptions().timeZone
  },
  sinceTime(date: string) {
    const dateObj = parseISO(date)

    if (!isValid(dateObj)) return ''

    const now = new Date()
    const isPast = compareAsc(dateObj, now) <= 0
    const daysDiff = Math.abs(differenceInCalendarDays(now, dateObj))

    if (daysDiff >= 7 && daysDiff < 30) {
      const weeks = Math.floor(daysDiff / 7)
      if (weeks === 1) return isPast ? 'hace una semana' : 'en una semana'
      return isPast ? `hace ${weeks} semanas` : `en ${weeks} semanas`
    }

    return formatDistanceToNowStrict(dateObj, {
      addSuffix: true,
      locale: es,
      roundingMethod: 'floor',
    })
  },
}
