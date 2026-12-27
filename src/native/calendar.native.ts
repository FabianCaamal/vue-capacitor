import { Calendar, type CreateEventOptions } from '@capacitor/calendar'

export class CalendarEventCancelledError extends Error {
  constructor() {
    super('El usuario canceló la edición del evento.')
  }
}

function isCalendarEventCancelled(error: unknown) {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    error.code === 'OS-PLUG-CLDR-0006'
  )
}

export const calendarService = {
  async openEventEditor(options: CreateEventOptions) {
    try {
      return await Calendar.createEventInteractively(options)
    } catch (error) {
      if (isCalendarEventCancelled(error)) {
        throw new CalendarEventCancelledError()
      }
      throw error
    }
  },
}
