import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import TextInput from '../TextInput/TextInput.vue'

describe('TextInput', () => {
  it('shows and clears the error state as textError changes', async () => {
    const wrapper = mount(TextInput, { props: { label: 'Usuario', placeholder: 'Usuario' } })
    const input = wrapper.get('input')
    const control = wrapper.get('.field__control')

    expect(wrapper.find('.field__error').exists()).toBe(false)
    expect(control.classes()).not.toContain('field__control--error')
    expect(input.attributes('aria-invalid')).toBeUndefined()
    expect(input.attributes('aria-describedby')).toBeUndefined()

    await wrapper.setProps({ textError: 'Campo obligatorio' })
    const error = wrapper.get('.field__error')
    expect(error.text()).toBe('Campo obligatorio')
    expect(control.classes()).toContain('field__control--error')
    expect(input.attributes('aria-invalid')).toBe('true')
    expect(input.attributes('aria-describedby')).toBe(error.attributes('id'))

    await wrapper.setProps({ textError: '' })
    expect(wrapper.find('.field__error').exists()).toBe(false)
    expect(control.classes()).not.toContain('field__control--error')
    expect(input.attributes('aria-invalid')).toBeUndefined()
    expect(input.attributes('aria-describedby')).toBeUndefined()
  })
})
