import { mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import AccountStatementDocumentView from '@/views/inside/AccountStatementDocumentView.vue'

const mocks = vi.hoisted(() => ({ back: vi.fn(), getPdfByFolio: vi.fn() }))
vi.mock('@/services/estadoCuentaService', () => ({
  estadoCuentaService: { getPdfByFolio: mocks.getPdfByFolio },
}))
vi.mock('@/stores/contract.store', () => ({
  useContractStore: () => ({ currentFolio: 'folio-123' }),
}))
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

beforeEach(() => {
  mocks.back.mockReset()
  mocks.getPdfByFolio.mockReset()
})

describe('AccountStatementDocumentView', () => {
  it('opens the PDF returned by the API', async () => {
    const blob = new Blob(['PDF content'], { type: 'application/pdf' })
    mocks.getPdfByFolio.mockResolvedValue(blob)
    const wrapper = mount(AccountStatementDocumentView, {
      global: {
        mocks: { $router: { back: mocks.back } },
        stubs: { PdfDocumentViewer: true, SpreadsheetViewer: true },
      },
    })
    await vi.waitFor(() => expect(wrapper.find('pdf-document-viewer-stub').exists()).toBe(true))
    expect(wrapper.getComponent({ name: 'PdfDocumentViewer' }).props('source')).toBe(blob)
    expect(mocks.getPdfByFolio).toHaveBeenCalledWith('folio-123')
    wrapper.unmount()
  })

  it('returns to the account status screen', async () => {
    mocks.getPdfByFolio.mockResolvedValue(new Blob(['PDF content'], { type: 'application/pdf' }))
    const wrapper = mount(AccountStatementDocumentView, {
      global: {
        mocks: { $router: { back: mocks.back } },
        stubs: { PdfDocumentViewer: true },
      },
    })
    await wrapper.get('button[aria-label="Volver"]').trigger('click')
    expect(mocks.back).toHaveBeenCalledOnce()
    wrapper.unmount()
  })
})
