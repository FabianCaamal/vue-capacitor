import type { AxiosInstance, AxiosRequestConfig } from 'axios'
import { apiInstance } from './api.instance'

export abstract class ApiService {
  protected abstract module: string
  protected api: AxiosInstance = apiInstance

  protected async makeRequest<R>(config: AxiosRequestConfig): Promise<R> {
    const response = await this.api.request<R>({
      ...config,
      url: `/${this.module}${config.url ?? ''}`,
    })
    return response.data
  }
}
