import { createPinia, setActivePinia } from 'pinia'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { describe, expect, it, vi } from 'vitest'
import { RECOVERY_PASS_STEPS, useRecoveryPassStore } from '@/stores/recoveryPass.store'
import RecoveryPass from '../RecoveryPass.vue'

vi.mock('konsta/vue', () => ({
  kPreloader: { template: '<span />' },
  kDialog: { template: '<div><slot name="title" /><slot /><slot name="buttons" /></div>' },
  kDialogButton: { template: '<button><slot /></button>' },
}))
vi.mock('@/components/core', () => ({
  AlertError: { template: '<div />' },
  AppCaptcha: { template: '<div />' },
  PasswordInput: { template: '<input />' },
  TextInput: { template: '<input />' },
  TwoFaInput: { template: '<input />' },
}))
vi.mock('vue-router', () => ({
  useRouter: () => ({ replace: vi.fn() }),
}))

describe('RecoveryPass', () => {
  it('muestra el paso actual y permite reiniciar el store', async () => {
    setActivePinia(createPinia())
    const store = useRecoveryPassStore()
    const wrapper = mount(RecoveryPass, { global: { stubs: { RouterLink: true } } })

    expect(wrapper.get('h1').text()).toBe('Recuperar contraseña')

    store.currentStep = RECOVERY_PASS_STEPS.VERIFY
    await nextTick()
    expect(wrapper.get('h1').text()).toBe('Verifica tu identidad')

    store.currentStep = RECOVERY_PASS_STEPS.RESET
    await nextTick()
    expect(wrapper.get('h1').text()).toBe('Actualizar contraseña')

    store.goToRequestStep()
    await nextTick()
    expect(wrapper.get('h1').text()).toBe('Recuperar contraseña')
    wrapper.unmount()
  })
})
