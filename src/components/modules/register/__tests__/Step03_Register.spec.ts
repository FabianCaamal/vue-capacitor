import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { describe, expect, it, vi } from 'vitest'
import Step03_Register from '../Step03_Register.vue'

vi.mock('@/components/core', async () => ({
  AlertError: { template: '<div />' },
  AppCaptcha: (await import('vue')).defineComponent({
    emits: ['token'],
    mounted() {
      this.$emit('token', 'token')
    },
    template: '<div />',
  }),
  PasswordInput: (await import('@/components/core/PasswordInput/PasswordInput.vue')).default,
  TextInput: (await import('@/components/core/TextInput/TextInput.vue')).default,
}))
vi.mock('konsta/vue', () => ({
  kPreloader: { template: '<span />' },
  kDialog: { template: '<div><slot name="title" /><slot /><slot name="buttons" /></div>' },
  kDialogButton: { template: '<button><slot /></button>' },
}))
vi.mock('vue-router', () => ({
  useRouter: () => ({ push: vi.fn() }),
}))
vi.mock('@/stores/register.store', () => ({
  useRegisterStore: () => ({ register: vi.fn() }),
}))

describe('Step03_Register', () => {
  it('explains the requirements and enables registration only for a valid matching password', async () => {
    const wrapper = mount(Step03_Register, { attachTo: document.body })
    const username = wrapper.get<HTMLInputElement>('input[placeholder="Usuario"]')
    const password = wrapper.get<HTMLInputElement>('input[placeholder="Contraseña"]')
    const confirmation = wrapper.get<HTMLInputElement>('input[placeholder="Confirmar contraseña"]')
    const submit = wrapper.get('button.auth-form__submit')

    const requirements = wrapper.get(`#${password.attributes('aria-describedby')}`)
    expect(requirements.findAll('li').map((item) => item.text())).toEqual([
      'Iniciar con una letra mayúscula (pendiente)',
      'Un carácter especial: cualquier carácter que no sea letra, número ni espacio en blanco (por ejemplo: ! @ # $ %) (pendiente)',
      'Al menos 8 caracteres (pendiente)',
    ])
    expect(requirements.isVisible()).toBe(false)
    expect(password.attributes('aria-describedby')).toBeTruthy()
    expect(password.attributes('autocomplete')).toBe('new-password')
    expect(submit.attributes('disabled')).toBeDefined()

    password.element.focus()
    await nextTick()
    expect(requirements.isVisible()).toBe(true)
    const visibilityToggle = password.element.parentElement!.querySelector('button')!
    visibilityToggle.focus()
    await nextTick()
    expect(requirements.isVisible()).toBe(true)
    confirmation.element.focus()
    await nextTick()
    expect(requirements.isVisible()).toBe(false)
    password.element.focus()
    await nextTick()
    expect(requirements.isVisible()).toBe(true)

    await password.setValue('Á')
    expect(requirements.findAll('li').map((item) => item.text())).toEqual([
      'Iniciar con una letra mayúscula (cumplido)',
      'Un carácter especial: cualquier carácter que no sea letra, número ni espacio en blanco (por ejemplo: ! @ # $ %) (pendiente)',
      'Al menos 8 caracteres (pendiente)',
    ])
    await password.setValue('Á!abcdef')
    expect(requirements.findAll('li').every((item) => item.text().includes('(cumplido)'))).toBe(
      true,
    )
    await password.setValue('Á!abcde')
    expect(requirements.findAll('li')[2]!.text()).toContain('(pendiente)')

    await username.setValue('usuario')
    for (const invalid of ['a!abcdef', 'Abcdefgh', 'Á!abcde', 'Á!abcd😀']) {
      await password.setValue(invalid)
      await confirmation.setValue(invalid)
      expect(password.attributes('aria-invalid')).toBe('true')
      expect(submit.attributes('disabled')).toBeDefined()
    }

    await password.setValue('Á!abcdef')
    expect(submit.attributes('disabled')).toBeDefined()
    expect(wrapper.get('[role="alert"]').text()).toBe('Las contraseñas no coinciden.')
    expect(confirmation.attributes('aria-describedby')).toBe(
      wrapper.get('[role="alert"]').attributes('id'),
    )
    expect(confirmation.attributes('aria-invalid')).toBe('true')

    await confirmation.setValue('Á!abcdef')
    expect(wrapper.find('[role="alert"]').exists()).toBe(false)
    expect(password.attributes('aria-invalid')).toBeUndefined()
    expect(confirmation.attributes('aria-invalid')).toBeUndefined()
    expect(submit.attributes('disabled')).toBeUndefined()

    await password.setValue('Á!abcde😀')
    await confirmation.setValue('Á!abcde😀')
    expect(submit.attributes('disabled')).toBeUndefined()

    await confirmation.setValue('')
    expect(wrapper.find('[role="alert"]').exists()).toBe(false)
    expect(submit.attributes('disabled')).toBeDefined()
    wrapper.unmount()
  })

  it('requires an uppercase letter at the start', async () => {
    const wrapper = mount(Step03_Register)
    const username = wrapper.get<HTMLInputElement>('input[placeholder="Usuario"]')
    const password = wrapper.get<HTMLInputElement>('input[placeholder="Contraseña"]')
    const confirmation = wrapper.get<HTMLInputElement>('input[placeholder="Confirmar contraseña"]')
    const firstRequirement = wrapper.get(`#${password.attributes('aria-describedby')} li`)
    const submit = wrapper.get('button.auth-form__submit')

    await username.setValue('usuario')
    for (const invalid of ['a!Abcdef', '!Abcdefg', '1Abcdef!']) {
      await password.setValue(invalid)
      await confirmation.setValue(invalid)
      expect(firstRequirement.text()).toContain('(pendiente)')
      expect(submit.attributes('disabled')).toBeDefined()
    }

    await password.setValue('Á!abcdef')
    await confirmation.setValue('Á!abcdef')
    expect(firstRequirement.text()).toContain('(cumplido)')
    expect(submit.attributes('disabled')).toBeUndefined()
    wrapper.unmount()
  })
})
