import { createPinia, setActivePinia } from 'pinia'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { describe, expect, it } from 'vitest'
import { RECOVERY_PASS_STEPS, useRecoveryPassStore } from '@/stores/recoveryPass.store'
import RecoveryPass from '../RecoveryPass.vue'

describe('RecoveryPass', () => {
  it('muestra el paso actual y permite reiniciar el store', async () => {
    setActivePinia(createPinia())
    const store = useRecoveryPassStore()
    const wrapper = mount(RecoveryPass, { global: { stubs: { RouterLink: true } } })

    expect(wrapper.get('h1').text()).toBe('Recuperar contraseña')
    expect(wrapper.text()).toContain('aún no está disponible')

    store.currentStep = RECOVERY_PASS_STEPS.VERIFY
    await nextTick()
    expect(wrapper.get('h1').text()).toBe('Verifica tu identidad')

    store.currentStep = RECOVERY_PASS_STEPS.RESET
    await nextTick()
    expect(wrapper.get('h1').text()).toBe('Nueva contraseña')

    store.goToRequestStep()
    await nextTick()
    expect(wrapper.get('h1').text()).toBe('Recuperar contraseña')
    wrapper.unmount()
  })
})
