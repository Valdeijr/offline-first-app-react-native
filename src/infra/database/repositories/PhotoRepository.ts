import type { Photo } from '@/core/types/photoType'
import { getRealm } from '../realm'

export const PhotoRepository = {
  async getAll(): Promise<Photo[]> {
    const realm = await getRealm()
    const results = realm.objects<Photo>('Photo')
    return results.map(p => ({ ...p }))
  },

  async getById(id: string): Promise<Photo | null> {
    const realm = await getRealm()
    const result = realm.objectForPrimaryKey<Photo>('Photo', id)
    return result ? { ...result } : null
  },

  async getUnsynced(): Promise<Photo[]> {
    const realm = await getRealm()
    const results = realm.objects<Photo>('Photo').filtered('synced = false')
    return results.map(p => ({ ...p }))
  },

  async create(data: Photo): Promise<void> {
    console.log(data)
    try {
      const realm = await getRealm()
      realm.write(() => {
        realm.create('Photo', data, true)
      })
    } catch (error) {
      console.error(error)
    }
  },

  async update(id: string, partial: Partial<Photo>): Promise<void> {
    const realm = await getRealm()
    const existing = realm.objectForPrimaryKey<Photo>('Photo', id)
    if (!existing) return

    realm.write(() => {
      Object.assign(existing, partial)
    })
  },

  async delete(id: string): Promise<void> {
    const realm = await getRealm()
    const record = realm.objectForPrimaryKey('Photo', id)
    if (!record) return

    realm.write(() => {
      realm.delete(record)
    })
  },
}
