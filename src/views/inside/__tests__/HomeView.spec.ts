import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { nextTick } from 'vue'
import { describe, expect, it, vi } from 'vitest'
import { useContractStore } from '@/stores/contract.store'
import HomeView from '../HomeView.vue'

describe('HomeView', () => {
  it('shows a loading state until the contract image loads and handles image changes and errors', async () => {
    const pinia = createPinia()
    setActivePinia(pinia)
    const store = useContractStore()
    store.isLoading = true
    vi.spyOn(store, 'load').mockResolvedValue()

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

    expect(wrapper.text()).toContain('Cargando imagen del vehículo')
    expect(wrapper.find('img').exists()).toBe(false)

    store.contract.image = '/vehicle.png'
    store.isLoaded = true
    store.isLoading = false
    await nextTick()
    expect(wrapper.text()).toContain('Cargando imagen del vehículo')
    expect(wrapper.get('img').isVisible()).toBe(false)

    await wrapper.get('img').trigger('load')
    expect(wrapper.text()).not.toContain('Cargando imagen del vehículo')
    expect(wrapper.get('img').isVisible()).toBe(true)

    store.contract.image = '/another-vehicle.png'
    await nextTick()
    expect(wrapper.text()).toContain('Cargando imagen del vehículo')
    await wrapper.get('img').trigger('error')
    expect(wrapper.text()).not.toContain('Cargando imagen del vehículo')
    expect(wrapper.get('[role="alert"]').text()).toContain('No se pudo cargar')

    store.contract.image = ''
    await nextTick()
    expect(wrapper.get('[role="alert"]').text()).toContain('No se pudo cargar')

    wrapper.unmount()
  })
})
