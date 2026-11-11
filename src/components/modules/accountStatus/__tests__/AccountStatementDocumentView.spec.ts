import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import AccountStatementDocumentView from '@/views/inside/AccountStatementDocumentView.vue'

const { push } = vi.hoisted(() => ({ push: vi.fn() }))
vi.mock('vue-router', () => ({ useRouter: () => ({ push }) }))

function chooseFile(input: HTMLInputElement, file: File) {
  Object.defineProperty(input, 'files', { configurable: true, value: [file] })
}

describe('AccountStatementDocumentView', () => {
  it('opens the example, accepts an Excel file and rejects unsupported formats', async () => {
    const wrapper = mount(AccountStatementDocumentView, {
      global: { stubs: { PdfDocumentViewer: true, SpreadsheetViewer: true } },
    })
    expect(wrapper.find('pdf-document-viewer-stub').exists()).toBe(true)
    const input = wrapper.get('input[type="file"]')
    chooseFile(input.element as HTMLInputElement, new File(['data'], 'estado.xlsx'))
    await input.trigger('change')
    expect(wrapper.find('spreadsheet-viewer-stub').exists()).toBe(true)
    expect(wrapper.text()).toContain('estado.xlsx')

    chooseFile(input.element as HTMLInputElement, new File(['data'], 'estado.xls'))
    await input.trigger('change')
    expect(wrapper.get('[role="alert"]').text()).toContain('PDF o Excel (.xlsx)')
    expect(wrapper.find('spreadsheet-viewer-stub').exists()).toBe(true)
    wrapper.unmount()
  })

  it('returns to the account status screen', async () => {
    const wrapper = mount(AccountStatementDocumentView, {
      global: { stubs: { PdfDocumentViewer: true } },
    })
    await wrapper.get('button[aria-label="Volver al estado de cuenta"]').trigger('click')
    expect(push).toHaveBeenCalledWith({ name: 'accountStatus' })
    wrapper.unmount()
  })
})
