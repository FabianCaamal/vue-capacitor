import { Capacitor, registerPlugin } from '@capacitor/core'
import { Directory, Filesystem } from '@capacitor/filesystem'
import { Share } from '@capacitor/share'

interface EmailAttachmentPlugin {
  open(options: { uri: string; mimeType: string; subject: string }): Promise<void>
}

const EmailAttachment = registerPlugin<EmailAttachmentPlugin>('EmailAttachment')

export class DocumentShareError extends Error {}

function toBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('No se pudo leer el documento.'))
    reader.onload = () => {
      if (typeof reader.result !== 'string' || !reader.result.includes(',')) {
        reject(new Error('No se pudo leer el documento.'))
        return
      }
      resolve(reader.result.slice(reader.result.indexOf(',') + 1))
    }
    reader.readAsDataURL(blob)
  })
}

export async function shareDocument(source: string | File, type: 'pdf' | 'xlsx'): Promise<void> {
  const platform = Capacitor.getPlatform()
  if (platform !== 'ios' && platform !== 'android') {
    throw new DocumentShareError('El envío de documentos solo está disponible en la aplicación móvil.')
  }

  let blob: Blob
  if (typeof source === 'string') {
    const response = await fetch(source)
    if (!response.ok) throw new Error('No se pudo obtener el documento.')
    blob = await response.blob()
  } else {
    blob = source
  }

  const mimeType =
    type === 'pdf'
      ? 'application/pdf'
      : 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  const identifier = Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) =>
    byte.toString(16).padStart(2, '0'),
  ).join('')
  const { uri } = await Filesystem.writeFile({
    path: `shared-documents/${identifier}/estado-de-cuenta.${type}`,
    data: await toBase64(blob),
    directory: Directory.Cache,
    recursive: true,
  })

  if (platform === 'android') {
    try {
      await EmailAttachment.open({ uri, mimeType, subject: 'Estado de cuenta' })
    } catch (error) {
      if (
        error instanceof Error &&
        error.message === 'No hay aplicaciones de correo disponibles para adjuntar el documento.'
      ) {
        throw new DocumentShareError(error.message)
      }
      throw error
    }
  } else {
    try {
      await Share.share({ title: 'Estado de cuenta', files: [uri] })
    } catch (error) {
      if (error instanceof Error && error.message === 'Share canceled') return
      throw error
    }
  }
}
