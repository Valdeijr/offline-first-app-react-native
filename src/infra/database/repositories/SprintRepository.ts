import type { Sprint } from '@/core/types/sprintType'
import { getRealm } from '@/infra/database/realm'

export const SprintRepository = {
  async getAll(): Promise<Sprint[]> {
    const realm = await getRealm()
    const results = realm.objects<Sprint>('Sprint')
    return results.map(s => ({ ...s }))
  },

  async getById(id: string): Promise<Sprint | null> {
    const realm = await getRealm()
    const result = realm.objectForPrimaryKey<Sprint>('Sprint', id)
    return result ? { ...result } : null
  },

  async getByInspectonId(inspectionId: string): Promise<Sprint[]> {
    const realm = await getRealm()
    const results = realm.objects<Sprint>('Sprint').filtered('inspectionId == $0', inspectionId)
    return results.map(item => ({ ...(item.toJSON?.() ?? item) })) as Sprint[]
  },

  async getUnsynced(): Promise<Sprint[]> {
    const realm = await getRealm()
    const results = realm.objects<Sprint>('Sprint').filtered('synced == false')
    return results.map(s => ({ ...s }))
  },

  async create(data: Sprint): Promise<void> {
    try {
      console.log(data)
      const realm = await getRealm()
      realm.write(() => {
        realm.create('Sprint', data, true)
      })
    } catch (error) {
      console.error(error)
    }
  },

  async update(id: string, partial: Partial<Sprint>): Promise<void> {
    const realm = await getRealm()
    const existing = realm.objectForPrimaryKey<Sprint>('Sprint', id)
    if (!existing) return

    realm.write(() => {
      Object.assign(existing, partial)
    })
  },

  async delete(id: string): Promise<void> {
    const realm = await getRealm()
    const record = realm.objectForPrimaryKey('Sprint', id)
    if (!record) return

    realm.write(() => {
      realm.delete(record)
    })
  },
}
