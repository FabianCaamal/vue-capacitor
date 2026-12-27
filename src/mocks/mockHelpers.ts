import { AxiosError, type AxiosResponse, type InternalAxiosRequestConfig } from 'axios'
import type { ApiResponse } from '@/models/ApiResponse'
import { shouldFailMock } from './config'

export type MockService = (
  config: InternalAxiosRequestConfig,
) => AxiosResponse<unknown> | undefined | Promise<AxiosResponse<unknown> | undefined>

export function getMockRoute(config: InternalAxiosRequestConfig): string {
  return `${config.method?.toUpperCase()} ${config.url}`
}

export function createMockResponse<T>(
  config: InternalAxiosRequestConfig,
  data: T,
): AxiosResponse<T> {
  return { data, status: 200, statusText: 'OK', headers: {}, config }
}

export function createMockError(
  config: InternalAxiosRequestConfig,
  status: number,
  message: string,
): AxiosError {
  return new AxiosError(message, 'ERR_BAD_RESPONSE', config, undefined, {
    data: { message },
    status,
    statusText: message,
    headers: {},
    config,
  })
}

export function throwIfMockError(config: InternalAxiosRequestConfig, operation: string): void {
  if (shouldFailMock(operation)) {
    throw createMockError(config, 500, `Error simulado: ${operation}`)
  }
}

export function success<T>(data: T, message: string): ApiResponse<T> {
  return {
    success: true,
    code: 'OK',
    message,
    data,
    traceId: 'mock-trace',
    errors: null,
  }
}
