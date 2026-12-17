import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { nextTick } from 'vue'
import { describe, expect, it, vi } from 'vitest'
import type { Contrato } from '@/models/HomeResponse'
import { useContractStore } from '@/stores/contract.store'
import HomeView from '../HomeView.vue'

vi.mock('konsta/vue', () => ({
  kGlass: { template: '<div><slot /></div>' },
  kList: { template: '<div><slot /></div>' },
  kListItem: { template: '<div />' },
  kPopover: { template: '<div><slot /></div>' },
}))

describe('HomeView', () => {
  it('displays base64 images and resets image errors when the contract changes', async () => {
    const pinia = createPinia()
    setActivePinia(pinia)
    const store = useContractStore()
    vi.spyOn(store, 'load').mockResolvedValue()
    const contract: Contrato = {
      idContrato: 1,
      folioContrato: '1',
      idSituacionContrato: 1,
      situacionContrato: 'Activo',
      activo: true,
      grupo: 1,
      integrante: 1,
      vehiculo: {
        nombreVehiculo: 'Vehículo',
        imgAlmacenamientoBinario: 'aW1hZ2U=',
        imgTipoMime: 1,
      },
      precio: {
        idPrecio: 1,
        fechaReferenciaPrecio: '',
        precioVehiculo: 0,
        anioModelo: 2026,
        modelo: '',
        costoSeguro: 0,
        precioBase: 0,
        claveProducto: '',
        versionProducto: '',
      },
      ultimoDeposito: { precioUltimoDeposito: 0, fechaUltimoDeposito: '' },
      pagos: {
        mensualidades: 0,
        pagosRealizados: 0,
        saldoAlCorte: 0,
        saldoPorVencer: 0,
        saldoTotal: 0,
        importeActual: 0,
        fechaUltimoDeposito: '',
        fechaVencimiento: null,
        fechaEmision: '',
      },
    }
    store.contractList = [contract]
    store.isLoaded = true

    const wrapper = mount(HomeView, {
      attachTo: document.body,
      global: {
        plugins: [pinia],
        stubs: {
          Motion: { template: '<div><slot /></div>' },
          ContractCard: true,
          HomeSkeletonLoader: true,
        },
      },
    })

    expect(wrapper.get('img').attributes('src')).toBe('data:;base64,aW1hZ2U=')
    await wrapper.get('img').trigger('error')
    expect(wrapper.get('[role="alert"]').text()).toContain('No se pudo cargar')
    expect(wrapper.get('img').isVisible()).toBe(false)

    store.contractList[0]!.vehiculo.imgAlmacenamientoBinario = 'data:image/jpeg;base64,bmV3'
    await nextTick()
    expect(wrapper.get('img').attributes('src')).toBe('data:image/jpeg;base64,bmV3')
    expect(wrapper.get('img').isVisible()).toBe(true)
    expect(wrapper.find('[role="alert"]').exists()).toBe(false)

    store.contractList[0]!.vehiculo.imgAlmacenamientoBinario = ''
    await nextTick()
    expect(wrapper.get('[role="alert"]').text()).toContain('No se pudo cargar')

    wrapper.unmount()
  })
})
