import type { AxiosInstance, AxiosRequestConfig } from 'axios'
import { apiInstance } from './api.instance'
import type { ApiResponse } from '@/models/ApiResponse'

export abstract class BaseService<T> {
  protected abstract module: string
  protected api: AxiosInstance = apiInstance

  protected async makeRequest<R>(config: AxiosRequestConfig): Promise<ApiResponse<R>> {
    const response = await this.api.request<ApiResponse<R>>({
      ...config,
      url: `/${this.module}${config.url ?? ''}`,
    })

    return response.data
  }

  async get<R = T>(config?: AxiosRequestConfig): Promise<ApiResponse<R>> {
    return this.makeRequest<R>({ ...config, method: 'GET' })
  }

  async post<R = T, Body = unknown>(
    body: Body,
    config?: AxiosRequestConfig,
  ): Promise<ApiResponse<R>> {
    return this.makeRequest<R>({ ...config, method: 'POST', data: body })
  }
}
