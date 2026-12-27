import { flushPromises, mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { CalendarPlugin } from '@capacitor/calendar'
import type { downloadEventIcs } from '@/helpers/eventFunctions'
import EventCard from '../EventCard.vue'

const mocks = vi.hoisted(() => ({
  native: false,
  createEvent: vi.fn<CalendarPlugin['createEvent']>(),
  download: vi.fn<typeof downloadEventIcs>(),
}))

vi.mock('@capacitor/core', () => ({
  Capacitor: { isNativePlatform: () => mocks.native },
}))
vi.mock('@/native/calendar.native', () => ({
  CalendarPermissionError: class CalendarPermissionError extends Error {},
  calendarService: { createCalendarEvent: mocks.createEvent },
}))
vi.mock('@/helpers/eventFunctions', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/helpers/eventFunctions')>()),
  downloadEventIcs: mocks.download,
}))
vi.mock('konsta/vue', async () => {
  const { defineComponent } = await import('vue')
  const container = defineComponent({ template: '<div><slot /></div>' })
  return {
    kBadge: container,
    kBlockTitle: container,
    kCard: container,
    kButton: defineComponent({ template: '<button><slot /></button>' }),
  }
})

const event = {
  distribuidor: 'DISTRIBUIDOR',
  fechaEvento: '2026-03-04T13:05:00',
  razonSocial: 'AGENCIA DEL VALLE',
  calle: 'AVENIDA INSURGENTES',
  noExterior: '123',
  noInterior: 'INT 2',
  colonia: 'DEL VALLE',
  delegacionMunicipio: 'BENITO JUAREZ',
  cp: '03100',
  estado: 'CIUDAD DE MEXICO',
}

beforeEach(() => {
  vi.resetAllMocks()
  mocks.native = false
  mocks.createEvent.mockResolvedValue({})
})

function mountCard(durationMinutes?: number) {
  return mount(EventCard, { props: { events: [event], includePast: true, durationMinutes } })
}

async function clickCalendar(wrapper: ReturnType<typeof mountCard>) {
  const button = wrapper.findAll('button').find((item) => item.text().includes('Agregar al calendario'))
  expect(button).toBeDefined()
  await button!.trigger('click')
  await flushPromises()
}

describe('EventCard calendar', () => {
  it('downloads the selected event on web with the configured duration', async () => {
    const wrapper = mountCard(45)
    await clickCalendar(wrapper)
    expect(mocks.download).toHaveBeenCalledWith(
      expect.objectContaining({ key: event.fechaEvento, date: new Date(event.fechaEvento) }),
      45,
    )
    expect(mocks.createEvent).not.toHaveBeenCalled()
    wrapper.unmount()
  })

  it('creates the selected event natively with its full details and default duration', async () => {
    mocks.native = true
    const wrapper = mountCard()
    await clickCalendar(wrapper)
    const startDate = new Date(event.fechaEvento).getTime()
    expect(mocks.createEvent).toHaveBeenCalledWith({
      title: 'Evento de adjudicación Distribuidor',
      location: 'Agencia del Valle, Avenida Insurgentes 123, Int 2, Del Valle, Benito Juarez, Ciudad de Mexico, C.P. 03100',
      startDate,
      endDate: startDate + 120 * 60_000,
    })
    expect(mocks.download).not.toHaveBeenCalled()
    expect(wrapper.get('[role="status"]').text()).toContain('Evento agregado')
    wrapper.unmount()
  })

  it('shows native errors without downloading an ICS', async () => {
    mocks.native = true
    mocks.createEvent.mockRejectedValue(new Error('native failure'))
    const log = vi.spyOn(console, 'error').mockImplementation(() => {})
    const wrapper = mountCard()
    try {
      await clickCalendar(wrapper)
      expect(wrapper.get('[role="alert"]').text()).toContain('No se pudo agregar')
      expect(mocks.download).not.toHaveBeenCalled()
    } finally {
      wrapper.unmount()
      log.mockRestore()
    }
  })
})
