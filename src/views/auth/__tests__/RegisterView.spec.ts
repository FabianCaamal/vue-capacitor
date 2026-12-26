import { createPinia, setActivePinia } from 'pinia'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { REGISTER_STEPS, useRegisterStore } from '@/stores/register.store'
import { usePreferencesStore } from '@/stores/preferences.store'
import RegisterView from '../RegisterView.vue'

vi.mock('vue-router', () => ({ useRouter: () => ({ push: vi.fn() }) }))
vi.mock('konsta/vue', () => ({
  kPreloader: { template: '<span />' },
  kDialog: { template: '<div><slot name="title" /><slot /><slot name="buttons" /></div>' },
  kDialogButton: { template: '<button><slot /></button>' },
}))
vi.mock('@/components/core', () => ({
  TextInput: { template: '<input />' },
  PasswordInput: { template: '<input />' },
  TwoFaInput: { template: '<input />' },
  AppCaptcha: { template: '<div />' },
  AlertError: { template: '<div />' },
}))

afterEach(() => {
  vi.useRealTimers()
})

describe('RegisterView', () => {
  it('applies the selected transition when changing registration steps', async () => {
    vi.useFakeTimers()
    setActivePinia(createPinia())
    usePreferencesStore().setPageTransition('slide')
    const store = useRegisterStore()
    const wrapper = mount(RegisterView, { global: { stubs: { transition: false } } })

    for (const [step, heading] of [
      [REGISTER_STEPS.VERIFY, 'Verifica tu identidad'],
      [REGISTER_STEPS.REGISTER, 'Registro'],
      [REGISTER_STEPS.VALIDATE, 'Regístrate'],
    ] as const) {
      store.currentStep = step
      await nextTick()
      expect(wrapper.get('.auth-form > div').classes()).toContain('pt-slide-forward-leave-active')

      await vi.advanceTimersByTimeAsync(100)
      await nextTick()
      expect(wrapper.get('h1').text()).toBe(heading)
    }

    wrapper.unmount()
  })
})
