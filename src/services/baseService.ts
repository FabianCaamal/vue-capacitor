import type { AxiosRequestConfig } from 'axios'
import { ApiService } from './apiService'

export abstract class BaseService<T> extends ApiService {
  async get<R = T>(config?: AxiosRequestConfig): Promise<R> {
    return this.makeRequest<R>({ ...config, method: 'GET' })
  }

  async post<R = T, Body = unknown>(body: Body, config?: AxiosRequestConfig): Promise<R> {
    return this.makeRequest<R>({ ...config, method: 'POST', data: body })
  }
}
