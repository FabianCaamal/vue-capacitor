import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import LoginView from '../LoginView.vue'
import LoginPasswordView from '../LoginPasswordView.vue'

vi.mock('@/mocks/config', () => ({ isMockActive: true }))
vi.mock('@/stores/auth.store', () => ({
  useAuthStore: () => ({
    username: 'usuario',
    login: vi.fn<() => void>(),
    logout: vi.fn<() => void>(),
  }),
}))
vi.mock('vue-router', () => ({
  useRoute: () => ({ query: {} }),
  useRouter: () => ({ push: vi.fn<() => void>(), replace: vi.fn<() => void>() }),
}))
vi.mock('konsta/vue', () => ({ kPreloader: { template: '<span />' } }))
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
    AlertError: { template: '<div />' },
  }
})

describe('inicio de sesión sin conexión', () => {
  it.each([
    ['login', LoginView, ['usuario', 'contraseña']],
    ['contraseña guardada', LoginPasswordView, ['contraseña']],
  ] as const)('%s no necesita cargar CAPTCHA en modo mock', async (_, component, values) => {
    const wrapper = mount(component)
    const inputs = wrapper.findAll('input')
    for (const [index, value] of values.entries()) await inputs[index]!.setValue(value)
    expect(wrapper.findComponent({ name: 'AppCaptcha' }).exists()).toBe(false)
    expect(wrapper.get('button[type="submit"]').attributes('disabled')).toBeUndefined()
    wrapper.unmount()
  })
})
