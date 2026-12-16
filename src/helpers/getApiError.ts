import axios from 'axios'
import type { ApiResponse } from '@/models/ApiResponse'

export function getApiErrorMessage(
  error: unknown,
  defaultMessage = 'Ocurrió un error inesperado.',
): string {
  console.log(JSON.stringify(error))

  if (!axios.isAxiosError<ApiResponse<unknown>>(error)) {
    return defaultMessage
  }

  if (!error.response) {
    return 'No se recibió respuesta del servidor.'
  }

  const message = error.response.data?.message
  return typeof message === 'string' && message.trim() ? message : defaultMessage
}
