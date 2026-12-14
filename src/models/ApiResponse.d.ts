export interface ApiResponse<T> {
  success: boolean
  code: string
  message: string
  data: T
  traceId: string
  errors: Record<string, string[]> | null
}

export type ApiPromise<T> = Promise<ApiResponse<T>>
