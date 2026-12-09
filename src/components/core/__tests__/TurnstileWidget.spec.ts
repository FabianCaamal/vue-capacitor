import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'

async function loadTurnstileWidget(siteKey: string) {
  vi.resetModules()
  vi.stubEnv('VITE_TURNSTILE_SITE_KEY', siteKey)
  return (await import('../TurnstileWidget/TurnstileWidget.vue')).default
}

describe('TurnstileWidget', () => {
  afterEach(() => {
    delete window.turnstile
    vi.unstubAllEnvs()
    vi.restoreAllMocks()
  })

  it('emits tokens, clears expired or failed tokens, and removes the widget', async () => {
    const TurnstileWidget = await loadTurnstileWidget('site-key')
    const render = vi.fn<NonNullable<typeof window.turnstile>['render']>().mockReturnValue('widget')
    const reset = vi.fn()
    const remove = vi.fn()
    window.turnstile = { render, reset, remove }
    const log = vi.spyOn(console, 'error').mockImplementation(() => {})
    const wrapper = mount(TurnstileWidget, { props: { siteKey: 'site-key' } })
    const options = render.mock.calls[0]![1]

    options.callback('token')
    options['expired-callback']()
    options['error-callback']('error-code')
    expect(wrapper.emitted('token')).toEqual([[''], ['token'], [''], ['']])
    expect(log).toHaveBeenCalled()

    wrapper.vm.reset()
    expect(reset).toHaveBeenCalledWith('widget')
    wrapper.unmount()
    expect(remove).toHaveBeenCalledWith('widget')
  })

  it('reports a missing site key without loading the script', async () => {
    const TurnstileWidget = await loadTurnstileWidget('')
    const wrapper = mount(TurnstileWidget)
    await wrapper.vm.$nextTick()
    expect(wrapper.get('[role="alert"]').text()).toContain('VITE_TURNSTILE_SITE_KEY')
    expect(document.querySelector('script[src*="challenges.cloudflare.com"]')).toBeNull()
    wrapper.unmount()
  })

  it('allows retrying a failed script load and cleans up on unmount', async () => {
    const TurnstileWidget = await loadTurnstileWidget('site-key')
    const wrapper = mount(TurnstileWidget)
    const script = document.querySelector<HTMLScriptElement>(
      'script[src*="challenges.cloudflare.com"]',
    )!
    script.dispatchEvent(new Event('error'))
    await wrapper.vm.$nextTick()
    expect(wrapper.get('[role="alert"]').text()).toContain('No se pudo cargar')

    await wrapper.get('button').trigger('click')
    const retryScript = document.querySelector<HTMLScriptElement>(
      'script[src*="challenges.cloudflare.com"]',
    )
    expect(retryScript).not.toBe(script)
    expect(script.isConnected).toBe(false)
    wrapper.unmount()
    expect(retryScript?.isConnected).toBe(false)
  })
})
