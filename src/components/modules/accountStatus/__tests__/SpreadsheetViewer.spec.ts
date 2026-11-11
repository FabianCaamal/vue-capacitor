import { flushPromises, mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import SpreadsheetViewer from '../SpreadsheetViewer.vue'

const { load, worksheets } = vi.hoisted(() => {
  const makeSheet = (id: number, name: string, values: string[]) => ({
    id,
    name,
    rowCount: values.length,
    columnCount: 1,
    getRow: (number: number) => ({
      number,
      getCell: () => ({ text: values[number - 1] }),
    }),
  })
  return {
    load: vi.fn(),
    worksheets: [
      makeSheet(
        1,
        'Primera',
        Array.from({ length: 51 }, (_, index) => `Fila ${index + 1}`),
      ),
      makeSheet(2, 'Segunda', ['Otra hoja']),
    ],
  }
})

vi.mock('exceljs', () => ({
  Workbook: class {
    worksheets = worksheets
    xlsx = { load }
  },
}))

function makeFile() {
  return { arrayBuffer: () => Promise.resolve(new ArrayBuffer(0)) } as File
}

describe('SpreadsheetViewer', () => {
  beforeEach(() => {
    load.mockReset()
    load.mockResolvedValue(undefined)
  })

  it('paginates rows and resets the page when changing sheets', async () => {
    const wrapper = mount(SpreadsheetViewer, { props: { file: makeFile() } })
    await flushPromises()

    expect(wrapper.text()).toContain('Fila 50')
    expect(wrapper.text()).not.toContain('Fila 51')
    await wrapper.findAll('button')[1]!.trigger('click')
    expect(wrapper.text()).toContain('Fila 51')
    expect(wrapper.text()).toContain('2 / 2')

    await wrapper.find('select').setValue('1')
    expect(wrapper.text()).toContain('Otra hoja')
    expect(wrapper.text()).toContain('1 / 1')
    wrapper.unmount()
  })

  it('shows an error when the workbook cannot be opened', async () => {
    load.mockRejectedValue(new Error('Invalid workbook'))
    const log = vi.spyOn(console, 'error').mockImplementation(() => {})
    const wrapper = mount(SpreadsheetViewer, { props: { file: makeFile() } })
    await flushPromises()

    expect(wrapper.get('[role="alert"]').text()).toContain('No se pudo abrir el Excel')
    expect(log).toHaveBeenCalled()
    wrapper.unmount()
    log.mockRestore()
  })
})
