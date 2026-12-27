import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { CalendarPlugin } from '@capacitor/calendar'
import { calendarService, CalendarEventCancelledError } from '../calendar.native'

const mocks = vi.hoisted(() => ({
  createEventInteractively: vi.fn<CalendarPlugin['createEventInteractively']>(),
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
  it('opens the event editor with the supplied details', async () => {
    mocks.createEventInteractively.mockResolvedValue({ id: '123' })

    await expect(calendarService.openEventEditor(options)).resolves.toEqual({ id: '123' })
    expect(mocks.createEventInteractively).toHaveBeenCalledWith(options)
  })

  it('treats closing the editor without saving as cancellation', async () => {
    mocks.createEventInteractively.mockRejectedValue({
      code: 'OS-PLUG-CLDR-0006',
    })

    await expect(calendarService.openEventEditor(options)).rejects.toBeInstanceOf(
      CalendarEventCancelledError,
    )
  })

  it('propagates errors other than cancellation', async () => {
    mocks.createEventInteractively.mockRejectedValue(new Error('calendar unavailable'))
    await expect(calendarService.openEventEditor(options)).rejects.toThrow('calendar unavailable')
  })
})
