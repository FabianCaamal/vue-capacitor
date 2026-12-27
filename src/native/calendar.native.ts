import { Calendar, type CreateEventOptions } from '@capacitor/calendar'

export class CalendarPermissionError extends Error {
  constructor() {
    super('Permite el acceso al calendario en los ajustes de tu dispositivo para agregar el evento.')
  }
}

export const calendarService = {
  async hasCalendarAccess() {
    let { writeCalendar } = await Calendar.checkPermissions()
    if (writeCalendar === 'prompt' || writeCalendar === 'prompt-with-rationale') {
      const permissions = await Calendar.requestPermissions({ permissions: ['writeCalendar'] })
      writeCalendar = permissions.writeCalendar
    }
    return writeCalendar === 'granted'
  },
  async createCalendarEvent(options: CreateEventOptions) {
    if (!(await calendarService.hasCalendarAccess())) {
      throw new CalendarPermissionError()
    }
    return await Calendar.createEvent(options)
  },
}
