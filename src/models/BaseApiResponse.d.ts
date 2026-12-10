export interface BaseApiResponse<T> {
  success: boolean
  code: string
  message: string
  data: T
  errors: null
  traceId: string
}
