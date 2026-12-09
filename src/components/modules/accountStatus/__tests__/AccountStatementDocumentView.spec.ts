import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import AccountStatementDocumentView from '@/views/inside/AccountStatementDocumentView.vue'

const { back } = vi.hoisted(() => ({ back: vi.fn() }))
vi.mock('vue-router', () => ({ useRouter: () => ({ back }) }))
vi.mock('konsta/vue', async () => {
  const { defineComponent } = await import('vue')
  const container = defineComponent({ template: '<div><slot /></div>' })
  return {
    kPage: container,
    kNavbar: defineComponent({ template: '<div><slot name="left" /><slot name="right" /></div>' }),
    kNavbarBackLink: defineComponent({
      emits: ['click'],
      template: '<button aria-label="Volver" @click="$emit(\'click\')">Volver</button>',
    }),
    kLink: defineComponent({ template: '<button><slot /></button>' }),
    kPopover: container,
    kList: container,
    kListItem: defineComponent({ template: '<button><slot /></button>' }),
    kDialog: container,
    kDialogButton: defineComponent({ template: '<button><slot /></button>' }),
  }
})

describe('AccountStatementDocumentView', () => {
  it('opens the example PDF document', () => {
    const wrapper = mount(AccountStatementDocumentView, {
      global: { stubs: { PdfDocumentViewer: true, SpreadsheetViewer: true } },
    })
    expect(wrapper.find('pdf-document-viewer-stub').exists()).toBe(true)
    wrapper.unmount()
  })

  it('returns to the account status screen', async () => {
    back.mockClear()
    const wrapper = mount(AccountStatementDocumentView, {
      global: { stubs: { PdfDocumentViewer: true } },
    })
    await wrapper.get('button[aria-label="Volver"]').trigger('click')
    expect(back).toHaveBeenCalledOnce()
    wrapper.unmount()
  })
})
