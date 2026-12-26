import { mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import AccountStatementDocumentView from '@/views/inside/AccountStatementDocumentView.vue'

const mocks = vi.hoisted(() => ({ share: vi.fn() }))
vi.mock('vue-router', () => ({ useRouter: () => ({ back: vi.fn() }) }))
vi.mock('@/native/documentShare.native', () => ({
  DocumentShareError: class DocumentShareError extends Error {},
  shareDocument: mocks.share,
}))
vi.mock('konsta/vue', async () => {
  const { defineComponent } = await import('vue')
  const container = defineComponent({ template: '<div><slot /></div>' })
  const dialog = defineComponent({
    props: ['opened'],
    template:
      '<div v-if="opened" role="dialog"><slot name="title" /><slot /><slot name="buttons" /></div>',
  })
  return {
    kPage: container,
    kNavbar: defineComponent({ template: '<div><slot name="left" /><slot name="right" /></div>' }),
    kNavbarBackLink: defineComponent({ template: '<span />' }),
    kLink: defineComponent({ template: '<button @click="$emit(\'click\', $event)"><slot /></button>' }),
    kPopover: container,
    kList: container,
    kDialog: dialog,
    kDialogButton: defineComponent({ template: '<button><slot /></button>' }),
    kListItem: defineComponent({
      props: ['title'],
      template: '<button @click="$emit(\'click\')">{{ title }}<slot name="media" /></button>',
    }),
  }
})

function mountView() {
  return mount(AccountStatementDocumentView, {
    global: {
      stubs: { PdfDocumentViewer: true, SpreadsheetViewer: true },
    },
  })
}

beforeEach(() => {
  mocks.share.mockReset()
})

describe('account statement sharing', () => {
  it('passes the displayed PDF to the sharing service', async () => {
    mocks.share.mockResolvedValue(undefined)
    const wrapper = mountView()
    await wrapper.findAll('button').find((button) => button.text() === 'Enviar por correo')!.trigger('click')
    expect(mocks.share).toHaveBeenCalledWith(expect.stringContaining('estado_cuenta'), 'pdf')
    wrapper.unmount()
  })

  it('shows a useful error when sharing fails', async () => {
    mocks.share.mockRejectedValue(new Error('native failure'))
    const log = vi.spyOn(console, 'error').mockImplementation(() => {})
    const wrapper = mountView()
    try {
      await wrapper.findAll('button').find((button) => button.text() === 'Enviar por correo')!.trigger('click')
      await vi.waitFor(() =>
        expect(wrapper.get('[role="dialog"]').text()).toContain('No se pudo compartir el documento.'),
      )
    } finally {
      wrapper.unmount()
      log.mockRestore()
    }
  })
})
