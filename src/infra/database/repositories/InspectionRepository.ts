import type { Inspection } from '@/core/types/inspectionType'
import { getRealm } from '@/infra/database/realm'

export const InspectionRepository = {
  async getAll(): Promise<Inspection[]> {
    const realm = await getRealm()
    const results = realm.objects<Inspection>('Inspection')
    return results.map(i => ({ ...i }))
  },

  async getById(id: string): Promise<Inspection | null> {
    const realm = await getRealm()
    const result = realm.objectForPrimaryKey<Inspection>('Inspection', id)
    return result ? { ...result } : null
  },

  //Get by columnId, pegar a inspeção pelo id da coluna
  async getByColumnId(columnId: string): Promise<Inspection | null> {
    const realm = await getRealm()
    const result = realm.objects<Inspection>('Inspection').filtered('columnId == $0', columnId)[0]
    return result ? ({ ...(result.toJSON?.() ?? result) } as Inspection) : null
  },

  async getUnsynced(): Promise<Inspection[]> {
    const realm = await getRealm()
    const results = realm.objects<Inspection>('Inspection').filtered('synced == false')
    return results.map(i => ({ ...i }))
  },

  async create(data: Inspection): Promise<void> {
    try {
      const realm = await getRealm()
      realm.write(() => {
        realm.create('Inspection', data, true)
      })
    } catch (error) {
      console.error(error)
    }
  },

  async update(id: string, partial: Partial<Inspection>): Promise<void> {
    const realm = await getRealm()
    const existing = realm.objectForPrimaryKey<Inspection>('Inspection', id)
    if (!existing) return

    realm.write(() => {
      Object.assign(existing, partial)
    })
  },

  async delete(id: string): Promise<void> {
    const realm = await getRealm()
    const record = realm.objectForPrimaryKey('Inspection', id)
    if (!record) return

    realm.write(() => {
      realm.delete(record)
    })
  },
}
