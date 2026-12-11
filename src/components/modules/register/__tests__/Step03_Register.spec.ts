import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { describe, expect, it, vi } from 'vitest'
import Step03_Register from '../Step03_Register.vue'

vi.mock('@/components/core', async () => ({
  PasswordInput: (await import('@/components/core/PasswordInput/PasswordInput.vue')).default,
  TextInput: (await import('@/components/core/TextInput/TextInput.vue')).default,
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
      'Una letra mayúscula (pendiente)',
      'Un carácter especial (pendiente)',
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
      'Una letra mayúscula (cumplido)',
      'Un carácter especial (pendiente)',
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
})
