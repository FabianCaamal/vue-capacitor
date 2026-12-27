import { describe, expect, it } from 'vitest'
import type { AppEvento } from '@/models/AppEvento'
import { dateFunctions } from '../dateFunctions'
import {
  getEventAddress,
  getEventCountdownLabel,
  getEventMapsUrl,
  getEventNativeMapsUrl,
  titleCase,
} from '../eventFunctions'

const event: AppEvento = {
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

describe('event helpers', () => {
  it('formats event names and addresses while preserving acronyms', () => {
    expect(titleCase('ÁLVARO OBREGÓN, S.A. DE C.V.')).toBe('Álvaro Obregón, S.A. de C.V.')
    expect(getEventAddress(event)).toBe(
      'Avenida Insurgentes 123, Int 2, Del Valle, Benito Juarez, Ciudad de Mexico, C.P. 03100',
    )
  })

  it('builds event date details and calendar dates', () => {
    const date = new Date(2026, 2, 4, 13, 5)
    const details = dateFunctions.getEventDetails(date, new Date(2026, 2, 4, 0, 0))

    expect(details).toMatchObject({
      weekday: 'Miércoles',
      day: 4,
      monthShort: 'Mar',
      year: 2026,
      longDate: 'Mié, 4 de mar de 2026',
      days: 0,
      isPast: false,
    })
    expect(dateFunctions.toIcsDate(date)).toBe('20260304T130500')
  })

  it('provides countdown labels and an encoded maps URL', () => {
    expect(getEventCountdownLabel(-1)).toBe('Evento finalizado')
    expect(getEventCountdownLabel(0)).toBe('Es hoy')
    expect(getEventCountdownLabel(1)).toBe('Es mañana')
    expect(getEventCountdownLabel(3)).toBe('Faltan 3 días')
    expect(getEventMapsUrl('Agencia del Valle', 'Av. Reforma 123')).toContain(
      'query=Agencia%20del%20Valle%2C%20Av.%20Reforma%20123',
    )
    expect(getEventNativeMapsUrl('Agencia del Valle', 'Av. Reforma 123', 'android')).toBe(
      'geo:0,0?q=Agencia%20del%20Valle%2C%20Av.%20Reforma%20123',
    )
    expect(getEventNativeMapsUrl('Agencia del Valle', 'Av. Reforma 123', 'ios')).toBe(
      'maps://?q=Agencia%20del%20Valle%2C%20Av.%20Reforma%20123',
    )
  })
})
