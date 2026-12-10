import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import TwoFaInput from '../TwoFaInput/TwoFaInput.vue'

describe('TwoFaInput', () => {
  it('renders the requested number of digits and follows model changes', async () => {
    const wrapper = mount(TwoFaInput, { props: { rows: 4, modelValue: '1234' } })
    expect(
      wrapper.findAll('input').map((input) => (input.element as HTMLInputElement).value),
    ).toEqual(['1', '2', '3', '4'])

    await wrapper.setProps({ modelValue: '98' })
    expect(
      wrapper.findAll('input').map((input) => (input.element as HTMLInputElement).value),
    ).toEqual(['9', '8', '', ''])
    await wrapper.setProps({ rows: 2 })
    expect(wrapper.findAll('input')).toHaveLength(2)
  })

  it('accepts digits, advances focus, and deletes the previous digit', async () => {
    const wrapper = mount(TwoFaInput, { attachTo: document.body, props: { rows: 3 } })
    const inputs = wrapper.findAll('input')
    await inputs[0]!.setValue('1')
    expect(wrapper.emitted('update:modelValue')?.slice(-1)[0]).toEqual(['1'])
    expect(document.activeElement).toBe(inputs[1]!.element)

    await inputs[1]!.setValue('x')
    expect((inputs[1]!.element as HTMLInputElement).value).toBe('')
    await inputs[1]!.trigger('keydown', { key: 'Backspace' })
    expect(wrapper.emitted('update:modelValue')?.slice(-1)[0]).toEqual([''])
    expect(document.activeElement).toBe(inputs[0]!.element)
    wrapper.unmount()
  })

  it('distributes pasted digits and truncates when rows decreases', async () => {
    const wrapper = mount(TwoFaInput, { props: { rows: 4 } })
    await wrapper.get('input').trigger('paste', {
      clipboardData: { getData: () => '12 34 56' },
    })
    expect(wrapper.emitted('update:modelValue')?.slice(-1)[0]).toEqual(['1234'])
    await wrapper.setProps({ rows: 2 })
    expect(wrapper.emitted('update:modelValue')?.slice(-1)[0]).toEqual(['12'])
  })
})
