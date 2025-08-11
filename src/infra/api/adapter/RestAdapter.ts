// src/infrastructure/api/adapter/RestAdapter.ts
import type { ApiController } from '../ApiController'
import { ErrorMiddleware } from '../middleware/ErrorMiddleware'
import type { iDataAdapter } from './iDataAdapter'

export class RestAdapter implements iDataAdapter {
  private apiController: ApiController

  constructor(apiController: ApiController) {
    this.apiController = apiController
  }

  async create<T>(endpoint: string, data: T): Promise<T> {
    try {
      const result = await this.apiController.ApiRequest<T>(endpoint, { method: 'POST', body: JSON.stringify(data) })
      return result
    } catch (error) {
      ErrorMiddleware.handle(error)
      throw error
    }
  }

  async createMany<T>(endpoint: string, items: T[]): Promise<T[]> {
    try {
      const result = await Promise.all(
        items.map(async item =>
          this.apiController.ApiRequest<T>(endpoint, { method: 'POST', body: JSON.stringify(item) })
        )
      )
      return result
    } catch (error) {
      ErrorMiddleware.handle(error)
      throw error
    }
  }

  async read<T>(endpoint: string, id?: string): Promise<T | T[]> {
    try {
      const url = id ? `${endpoint}/${id}` : endpoint
      const result = await this.apiController.ApiRequest<T>(url, { method: 'GET' })
      return result
    } catch (error) {
      ErrorMiddleware.handle(error)
      throw error
    }
  }

  async update<T>(endpoint: string, id: string, data: Partial<T>): Promise<T> {
    try {
      const result = await this.apiController.ApiRequest<T>(`${endpoint}/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(data),
      })
      return result
    } catch (error) {
      ErrorMiddleware.handle(error)
      throw error
    }
  }

  async delete(endpoint: string, id: string): Promise<void> {
    try {
      await this.apiController.ApiRequest<void>(`${endpoint}/${id}`, { method: 'DELETE' })
    } catch (error) {
      ErrorMiddleware.handle(error)
      throw error
    }
  }

  async createMultipart(endpoint: string, formData: FormData) {
    return await this.apiController.UploadMultipart(endpoint, formData)
  }

}
