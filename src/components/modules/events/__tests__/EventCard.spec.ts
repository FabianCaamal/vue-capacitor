import { flushPromises, mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { CalendarPlugin } from '@capacitor/calendar'
import type { downloadEventIcs } from '@/helpers/eventFunctions'
import EventCard from '../EventCard.vue'

const mocks = vi.hoisted(() => ({
  native: false,
  openEventEditor: vi.fn<CalendarPlugin['createEventInteractively']>(),
  openEventLocation: vi.fn(),
  download: vi.fn<typeof downloadEventIcs>(),
  CalendarEventCancelledError: class extends Error {},
}))

vi.mock('@capacitor/core', () => ({
  Capacitor: { isNativePlatform: () => mocks.native },
}))
vi.mock('@/native/calendar.native', () => ({
  CalendarEventCancelledError: mocks.CalendarEventCancelledError,
  calendarService: { openEventEditor: mocks.openEventEditor },
}))
vi.mock('@/native/maps.native', () => ({
  mapsService: { openEventLocation: mocks.openEventLocation },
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
    kButton: defineComponent({
      props: { href: String },
      template: '<component :is="href ? \'a\' : \'button\'" :href="href"><slot /></component>',
    }),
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
  mocks.openEventEditor.mockResolvedValue({})
  mocks.openEventLocation.mockResolvedValue(undefined)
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

async function clickMaps(wrapper: ReturnType<typeof mountCard>) {
  const link = wrapper.findAll('a').find((item) => item.text().includes('Cómo llegar'))
  expect(link).toBeDefined()
  await link!.trigger('click')
  await flushPromises()
}

describe('EventCard calendar', () => {
  it('opens the location in a new web tab without invoking native maps', async () => {
    const wrapper = mountCard()
    const link = wrapper.find('a')
    expect(link.attributes('target')).toBe('_blank')
    expect(link.attributes('href')).toContain('https://www.google.com/maps/search/')
    await clickMaps(wrapper)
    expect(mocks.openEventLocation).not.toHaveBeenCalled()
    wrapper.unmount()
  })

  it('opens the location through the native maps service', async () => {
    mocks.native = true
    const wrapper = mountCard()
    await clickMaps(wrapper)
    expect(mocks.openEventLocation).toHaveBeenCalledWith(
      'Agencia del Valle',
      'Avenida Insurgentes 123, Int 2, Del Valle, Benito Juarez, Ciudad de Mexico, C.P. 03100',
    )
    wrapper.unmount()
  })

  it('shows an error when the native maps service cannot open the location', async () => {
    mocks.native = true
    mocks.openEventLocation.mockRejectedValue(new Error('native failure'))
    const log = vi.spyOn(console, 'error').mockImplementation(() => {})
    const wrapper = mountCard()
    try {
      await clickMaps(wrapper)
      expect(wrapper.get('[role="alert"]').text()).toContain('No se pudo abrir la ubicación')
      expect(log).toHaveBeenCalledOnce()
    } finally {
      wrapper.unmount()
      log.mockRestore()
    }
  })

  it('downloads the selected event on web with the configured duration', async () => {
    const wrapper = mountCard(45)
    await clickCalendar(wrapper)
    expect(mocks.download).toHaveBeenCalledWith(
      expect.objectContaining({ key: event.fechaEvento, date: new Date(event.fechaEvento) }),
      45,
    )
    expect(mocks.openEventEditor).not.toHaveBeenCalled()
    wrapper.unmount()
  })

  it('opens the native event editor with full details and default duration', async () => {
    mocks.native = true
    const wrapper = mountCard()
    await clickCalendar(wrapper)
    const startDate = new Date(event.fechaEvento).getTime()
    expect(mocks.openEventEditor).toHaveBeenCalledWith({
      title: 'Evento de adjudicación Distribuidor',
      location: 'Agencia del Valle, Avenida Insurgentes 123, Int 2, Del Valle, Benito Juarez, Ciudad de Mexico, C.P. 03100',
      startDate,
      endDate: startDate + 120 * 60_000,
    })
    expect(mocks.download).not.toHaveBeenCalled()
    expect(wrapper.find('[role="status"]').exists()).toBe(false)
    wrapper.unmount()
  })

  it('shows native errors without downloading an ICS', async () => {
    mocks.native = true
    mocks.openEventEditor.mockRejectedValue(new Error('native failure'))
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

  it('does not show an error when the user cancels the native editor', async () => {
    mocks.native = true
    mocks.openEventEditor.mockRejectedValue(new mocks.CalendarEventCancelledError())
    const wrapper = mountCard()
    const log = vi.spyOn(console, 'error').mockImplementation(() => {})
    try {
      await clickCalendar(wrapper)
      expect(wrapper.find('[role="alert"]').exists()).toBe(false)
      expect(log).not.toHaveBeenCalled()
    } finally {
      wrapper.unmount()
      log.mockRestore()
    }
  })
})
