import { beforeEach, describe, expect, it, vi } from 'vitest'
import { Directory } from '@capacitor/filesystem'
import { shareDocument } from '../documentShare.native'

const mocks = vi.hoisted(() => ({
  platform: 'web',
  writeFile: vi.fn(),
  email: vi.fn(),
  share: vi.fn(),
}))

vi.mock('@capacitor/core', () => ({
  Capacitor: { getPlatform: () => mocks.platform },
  registerPlugin: () => ({ open: mocks.email }),
}))
vi.mock('@capacitor/filesystem', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@capacitor/filesystem')>()),
  Filesystem: { writeFile: mocks.writeFile },
}))
vi.mock('@capacitor/share', () => ({ Share: { share: mocks.share } }))

beforeEach(() => {
  vi.clearAllMocks()
  mocks.platform = 'web'
  mocks.writeFile.mockResolvedValue({ uri: 'file:///cache/estado.pdf' })
  mocks.email.mockResolvedValue(undefined)
  mocks.share.mockResolvedValue({})
})

describe('shareDocument', () => {
  it('informs web users without fetching or writing the document', async () => {
    await expect(shareDocument('/estado.pdf', 'pdf')).rejects.toThrow(
      'solo está disponible en la aplicación móvil',
    )
    expect(mocks.writeFile).not.toHaveBeenCalled()
  })

  it('attaches the selected Excel file to the Android email chooser', async () => {
    mocks.platform = 'android'
    await shareDocument(new File(['excel data'], 'estado.xlsx'), 'xlsx')

    expect(mocks.writeFile).toHaveBeenCalledWith(
      expect.objectContaining({
        path: expect.stringMatching(/^shared-documents\/[^/]+\/estado-de-cuenta\.xlsx$/),
        data: btoa('excel data'),
        directory: Directory.Cache,
      }),
    )
    expect(mocks.email).toHaveBeenCalledWith({
      uri: 'file:///cache/estado.pdf',
      mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      subject: 'Estado de cuenta',
    })
    expect(mocks.share).not.toHaveBeenCalled()
  })

  it('shares the PDF contents on iOS and treats cancellation as normal', async () => {
    mocks.platform = 'ios'
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      blob: async () => new Blob(['pdf data']),
    } as Response)
    mocks.share.mockRejectedValue(new Error('Share canceled'))
    try {
      await expect(shareDocument('/estado.pdf', 'pdf')).resolves.toBeUndefined()
      expect(mocks.writeFile).toHaveBeenCalledWith(
        expect.objectContaining({ data: btoa('pdf data') }),
      )
      expect(mocks.share).toHaveBeenCalledWith({
        title: 'Estado de cuenta',
        files: ['file:///cache/estado.pdf'],
      })
    } finally {
      fetchMock.mockRestore()
    }
  })

  it('reports when Android has no compatible email app', async () => {
    mocks.platform = 'android'
    mocks.email.mockRejectedValue(
      new Error('No hay aplicaciones de correo disponibles para adjuntar el documento.'),
    )
    await expect(shareDocument(new File(['pdf'], 'estado.pdf'), 'pdf')).rejects.toThrow(
      'No hay aplicaciones de correo disponibles',
    )
  })

  it('does not open a share sheet if fetching the document fails', async () => {
    mocks.platform = 'ios'
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: false } as Response)
    try {
      await expect(shareDocument('/estado.pdf', 'pdf')).rejects.toThrow(
        'No se pudo obtener el documento.',
      )
      expect(mocks.writeFile).not.toHaveBeenCalled()
      expect(mocks.share).not.toHaveBeenCalled()
    } finally {
      fetchMock.mockRestore()
    }
  })
})
