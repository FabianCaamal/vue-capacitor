import { mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import AccountStatementDocumentView from '@/views/inside/AccountStatementDocumentView.vue'

const mocks = vi.hoisted(() => ({ share: vi.fn(), getPdfByFolio: vi.fn() }))
vi.mock('@/native/documentShare.native', () => ({
  DocumentShareError: class DocumentShareError extends Error {},
  shareDocument: mocks.share,
}))
vi.mock('@/services/estadoCuentaService', () => ({
  estadoCuentaService: { getPdfByFolio: mocks.getPdfByFolio },
}))
vi.mock('@/stores/contract.store', () => ({
  useContractStore: () => ({ currentFolio: 'folio-123' }),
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
      mocks: { $router: { back: vi.fn() } },
      stubs: { PdfDocumentViewer: true, SpreadsheetViewer: true },
    },
  })
}

beforeEach(() => {
  mocks.share.mockReset()
  mocks.getPdfByFolio.mockReset()
})

describe('account statement sharing', () => {
  it('passes the API PDF blob to the sharing service', async () => {
    const blob = new Blob(['PDF content'], { type: 'application/pdf' })
    mocks.getPdfByFolio.mockResolvedValue(blob)
    mocks.share.mockResolvedValue(undefined)
    const wrapper = mountView()
    await vi.waitFor(() => expect(mocks.getPdfByFolio).toHaveBeenCalledWith('folio-123'))
    await wrapper.findAll('button').find((button) => button.text() === 'Enviar por correo')!.trigger('click')
    expect(mocks.share).toHaveBeenCalledWith(blob, 'pdf')
    wrapper.unmount()
  })

  it('shows a useful error when sharing fails', async () => {
    mocks.getPdfByFolio.mockResolvedValue(new Blob(['PDF content'], { type: 'application/pdf' }))
    mocks.share.mockRejectedValue(new Error('native failure'))
    const log = vi.spyOn(console, 'error').mockImplementation(() => {})
    const wrapper = mountView()
    try {
      await vi.waitFor(() => expect(mocks.getPdfByFolio).toHaveBeenCalledWith('folio-123'))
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
