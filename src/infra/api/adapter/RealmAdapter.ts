import { getRealm } from '@/infra/database/realm'
import { safeCreate } from '@/infra/database/services/safeCreate'
import type { ApiController } from '../ApiController'
import type { iDataAdapter } from './iDataAdapter'

export class RealmAdapter implements iDataAdapter {
  private apiController: ApiController

  constructor(apiController: ApiController) {
    this.apiController = apiController
  }

  async create<T>(endpoint: string, data: T): Promise<T> {
    const realm = await getRealm()
    const schema = modelMap[endpoint]
    if (!schema) throw new Error(`Schema não definido para ${endpoint}`)

    realm.write(() => {
      safeCreate(realm, schema, data as any)
    })

    return data
  }

  async createMany<T>(endpoint: string, items: T[]): Promise<T[]> {
    const realm = await getRealm()
    const schema = modelMap[endpoint]
    if (!schema) throw new Error(`Schema não definido para ${endpoint}`)

    realm.write(() => {
      items.map(item => safeCreate(realm, schema, item as any))
    })

    return items
  }

  async read<T>(endpoint: string, id?: string): Promise<T | T[]> {
    const realm = await getRealm()
    const schema = modelMap[endpoint]
    if (!schema) throw new Error(`Schema não definido para ${endpoint}`)

    if (id) {
      const item = realm.objectForPrimaryKey<T>(schema, id as T[keyof T])
      return item ? { ...item } : (null as T)
    }

    return realm.objects<T>(schema).map(item => ({ ...item }))
  }

  async update<T>(endpoint: string, id: string, data: Partial<T>): Promise<T> {
    const realm = await getRealm()
    const schema = modelMap[endpoint]
    if (!schema) throw new Error(`Schema não definido para ${endpoint}`)

    const existing = realm.objectForPrimaryKey<T>(schema, id as T[keyof T])
    if (!existing) throw new Error(`Registro com id=${id} não encontrado`)

    realm.write(() => {
      Object.assign(existing, data)
    })

    return { ...existing }
  }

  async delete(endpoint: string, id: string): Promise<void> {
    const realm = await getRealm()
    const schema = modelMap[endpoint]
    if (!schema) throw new Error(`Schema não definido para ${endpoint}`)

    const item = realm.objectForPrimaryKey(schema, id)
    if (!item) return

    realm.write(() => {
      realm.delete(item)
    })
  }
}

const modelMap: Record<string, string> = {
  '/collaborators': 'Collaborator',
  '/projects-qc': 'Project',
  '/columns-qc': 'Column',
  '/inspections-qc': 'Inspection',
  '/sprints-qc': 'Sprint',
  '/steps-qc': 'Step',
  '/appointments-qc': 'Appointment',
  '/pendencies-qc': 'Pendency',
  '/photos-qc': 'Photo',
}
