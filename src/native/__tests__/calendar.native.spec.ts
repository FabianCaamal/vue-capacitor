import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { CalendarPlugin } from '@capacitor/calendar'
import { calendarService, CalendarPermissionError } from '../calendar.native'

const mocks = vi.hoisted(() => ({
  checkPermissions: vi.fn<CalendarPlugin['checkPermissions']>(),
  requestPermissions: vi.fn<CalendarPlugin['requestPermissions']>(),
  createEvent: vi.fn<CalendarPlugin['createEvent']>(),
}))

vi.mock('@capacitor/calendar', () => ({ Calendar: mocks }))

const options = {
  title: 'Evento',
  location: 'Agencia',
  startDate: 1000,
  endDate: 2000,
}

beforeEach(() => {
  vi.resetAllMocks()
})

describe('calendarService', () => {
  it('creates an event with existing write permission', async () => {
    mocks.checkPermissions.mockResolvedValue({ readCalendar: 'prompt', writeCalendar: 'granted' })
    mocks.createEvent.mockResolvedValue({ id: '123' })

    await expect(calendarService.createCalendarEvent(options)).resolves.toEqual({ id: '123' })
    expect(mocks.requestPermissions).not.toHaveBeenCalled()
    expect(mocks.createEvent).toHaveBeenCalledWith(options)
  })

  it('requests only write permission when needed', async () => {
    mocks.checkPermissions.mockResolvedValue({ readCalendar: 'prompt', writeCalendar: 'prompt' })
    mocks.requestPermissions.mockResolvedValue({ readCalendar: 'prompt', writeCalendar: 'granted' })
    mocks.createEvent.mockResolvedValue({})
    await calendarService.createCalendarEvent(options)
    expect(mocks.requestPermissions).toHaveBeenCalledWith({ permissions: ['writeCalendar'] })
    expect(mocks.createEvent).toHaveBeenCalledWith(options)
  })

  it.each(['denied', 'prompt-with-rationale'] as const)(
    'does not create an event when permission is denied (%s)',
    async (permission) => {
      mocks.checkPermissions.mockResolvedValue({ readCalendar: 'prompt', writeCalendar: permission })
      mocks.requestPermissions.mockResolvedValue({ readCalendar: 'prompt', writeCalendar: 'denied' })
      await expect(calendarService.createCalendarEvent(options)).rejects.toBeInstanceOf(
        CalendarPermissionError,
      )
      expect(mocks.createEvent).not.toHaveBeenCalled()
    },
  )

  it('propagates native creation failures', async () => {
    mocks.checkPermissions.mockResolvedValue({ readCalendar: 'prompt', writeCalendar: 'granted' })
    mocks.createEvent.mockRejectedValue(new Error('calendar unavailable'))
    await expect(calendarService.createCalendarEvent(options)).rejects.toThrow('calendar unavailable')
  })
})
