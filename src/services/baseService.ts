import type { AxiosInstance, AxiosRequestConfig } from 'axios'
import { apiInstance } from './api.instance'

export class BaseService {
  constructor(
    protected readonly path: string,
    protected readonly api: AxiosInstance = apiInstance,
  ) {}

  async get<T>(config?: AxiosRequestConfig): Promise<T> {
    const response = await this.api.get<T>(this.path, config)
    return response.data
  }

  async post<T, Body = unknown>(body: Body, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.api.post<T>(this.path, body, config)
    return response.data
  }
}
