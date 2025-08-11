// src/infrastructure/api/adapter/DataAdapter.ts
export interface iDataAdapter {
  create<T>(endpoint: string, data: T): Promise<T>
  createMany<T>(endpoint: string, items: T[]): Promise<T[]>
  read<T>(endpoint: string, id?: string): Promise<T | T[]>
  update<T>(endpoint: string, id: string, data: Partial<T>): Promise<T>
  delete(endpoint: string, id: string): Promise<void>
  sync?(): Promise<void>
}
