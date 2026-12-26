import type { AppEvento } from '@/models/AppEvento'
import { BaseService } from './baseService'
import type { ApiPromise } from '@/models/ApiResponse'

class ProximosEventosService extends BaseService<AppEvento> {
  protected module = 'Evento'

  async getProximos(): ApiPromise<AppEvento[]> {
    // return this.makeRequest({
    //   method: 'GET',
    //   url: '/ProximosEventos',
    // })
    const data = [
      {
        distribuidor: 'CONTIGO',
        fechaEvento: '2027-06-17T16:00:00',
        razonSocial: 'AUTOFINANCIAMIENTO DHM, S.A. DE C.V.',
        calle: 'ANTONIO DOVALI JAIME',
        noExterior: '70',
        noInterior: 'TORRE C PISO 1',
        colonia: 'ZEDEC SANTA FE',
        delegacionMunicipio: 'ÁLVARO OBREGÓN',
        cp: '01210',
        estado: 'CIUDAD DE MÉXICO',
      },
      {
        distribuidor: 'CONTIGO',
        fechaEvento: '2027-07-22T16:00:00',
        razonSocial: 'AUTOFINANCIAMIENTO DHM, S.A. DE C.V.',
        calle: 'ANTONIO DOVALI JAIME',
        noExterior: '70',
        noInterior: 'TORRE C PISO 1',
        colonia: 'ZEDEC SANTA FE',
        delegacionMunicipio: 'ÁLVARO OBREGÓN',
        cp: '01210',
        estado: 'CIUDAD DE MÉXICO',
      },
      {
        distribuidor: 'CONTIGO',
        fechaEvento: '2027-08-19T16:00:00',
        razonSocial: 'AUTOFINANCIAMIENTO DHM, S.A. DE C.V.',
        calle: 'ANTONIO DOVALI JAIME',
        noExterior: '70',
        noInterior: 'TORRE C PISO 1',
        colonia: 'ZEDEC SANTA FE',
        delegacionMunicipio: 'ÁLVARO OBREGÓN',
        cp: '01210',
        estado: 'CIUDAD DE MÉXICO',
      },
    ]

    return {
      code: '200',
      data: data,
      errors: null,
      message: 'OK',
      success: true,
      traceId: 'some-trace-id',
    }
  }
}

export const proximosEventosService = new ProximosEventosService()
