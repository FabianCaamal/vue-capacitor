import { flushPromises, mount } from '@vue/test-utils'
import { defineComponent } from 'vue'
import { describe, expect, it, vi } from 'vitest'
import LoginView from '../LoginView.vue'

const { login, reset } = vi.hoisted(() => ({
  login: vi.fn<(data: { username: string; password: string; captcha: string }) => Promise<void>>(),
  reset: vi.fn<() => void>(),
}))
vi.mock('@/stores/auth.store', () => ({ useAuthStore: () => ({ login }) }))
vi.mock('@/mocks/config', () => ({ isMockActive: false }))
vi.mock('vue-router', () => ({
  useRouter: () => ({ push: vi.fn<() => void>() }),
  RouterLink: { template: '<a><slot /></a>' },
}))
vi.mock('konsta/vue', () => ({
  kBlockFooter: { template: '<div><slot /></div>' },
  kPreloader: { template: '<span />' },
}))
vi.mock('@/components/core', () => {
  const input = {
    props: ['modelValue'],
    emits: ['update:modelValue'],
    template:
      '<input :value="modelValue" @input="$emit(\'update:modelValue\', $event.target.value)">',
  }
  return {
    TextInput: input,
    PasswordInput: input,
    AppCaptcha: { name: 'AppCaptcha', template: '<div />' },
    AlertError: { name: 'AlertError', template: '<div />' },
  }
})
const CaptchaStub = defineComponent({
  emits: ['token'],
  setup(_, { expose }) {
    expose({ reset })
    return () => null
  },
})

describe('LoginView', () => {
  it('requires a current token and resets the widget after a failed login', async () => {
    login.mockReset().mockRejectedValue(new Error('Login failed'))
    reset.mockReset()
    const log = vi.spyOn(console, 'error').mockImplementation(() => {})
    const wrapper = mount(LoginView, {
      global: {
        stubs: {
          AppCaptcha: CaptchaStub,
          Motion: { template: '<div><slot /></div>' },
        },
      },
    })
    await flushPromises()
    const inputs = wrapper.findAll('input')
    await inputs[0]!.setValue('usuario')
    await inputs[1]!.setValue('contraseña')
    const button = wrapper.get('button[type="submit"]')
    expect(button.attributes('disabled')).toBeDefined()

    wrapper.findComponent(CaptchaStub).vm.$emit('token', 'token')
    await wrapper.vm.$nextTick()
    expect(button.attributes('disabled')).toBeUndefined()
    wrapper.findComponent(CaptchaStub).vm.$emit('token', '')
    await wrapper.vm.$nextTick()
    await wrapper.get('form').trigger('submit')
    expect(login).not.toHaveBeenCalled()

    wrapper.findComponent(CaptchaStub).vm.$emit('token', 'token')
    await wrapper.vm.$nextTick()
    await wrapper.get('form').trigger('submit')
    await flushPromises()

    expect(login).toHaveBeenCalledWith({
      username: 'usuario',
      password: 'contraseña',
      captcha: 'token',
    })
    expect(reset).toHaveBeenCalled()
    const alert = wrapper.findComponent({ name: 'AlertError' })
    expect(alert.attributes('modelvalue')).toBe('true')
    expect(alert.attributes('message')).toContain('Ocurrió un error inesperado.')
    wrapper.unmount()
    log.mockRestore()
  })
})
