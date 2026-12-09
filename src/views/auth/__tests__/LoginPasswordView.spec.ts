import { mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import LoginPasswordView from '../LoginPasswordView.vue'

const { authStore, replace } = vi.hoisted(() => ({
  authStore: { username: 'usuario-guardado', login: vi.fn(), logout: vi.fn() },
  replace: vi.fn(),
}))

vi.mock('@/stores/auth.store', () => ({ useAuthStore: () => authStore }))
vi.mock('vue-router', () => ({
  useRoute: () => ({ query: {} }),
  useRouter: () => ({ push: vi.fn(), replace }),
}))
vi.mock('konsta/vue', () => ({ kPreloader: { template: '<span />' } }))
vi.mock('@/components/core', () => ({
  PasswordInput: { template: '<input />' },
  AppCaptcha: { template: '<div />' },
  AlertError: { template: '<div />' },
}))

describe('LoginPasswordView', () => {
  beforeEach(() => {
    authStore.username = 'usuario-guardado'
    replace.mockReset()
  })

  it('clears the saved username and returns to the login form to use another account', async () => {
    const wrapper = mount(LoginPasswordView)

    await wrapper.get('button[type="button"]').trigger('click')

    expect(authStore.username).toBe('')
    expect(authStore.logout).toHaveBeenCalled()
    expect(replace).toHaveBeenCalledWith({ name: 'login' })
  })
})
