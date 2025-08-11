import type { Drawer } from '@/core/types/drawerType'
import { getRealm } from '@/infra/database/realm'

export const DrawerRepository = {
  async getAll(): Promise<Drawer[]> {
    const realm = await getRealm()
    const results = realm.objects<Drawer>('Drawer')
    return results.map(d => ({ ...d }))
  },

  async getById(id: string): Promise<Drawer | null> {
    const realm = await getRealm()
    const result = realm.objectForPrimaryKey<Drawer>('Drawer', id)
    return result ? { ...result } : null
  },

  async getUnsynced(): Promise<Drawer[]> {
    const realm = await getRealm()
    const results = realm.objects<Drawer>('Drawer').filtered('synced == false')
    return results.map(d => ({ ...d }))
  },

  async create(data: Drawer): Promise<void> {
    const realm = await getRealm()
    realm.write(() => {
      realm.create('Drawer', data, true)
    })
  },

  async update(id: string, partial: Partial<Drawer>): Promise<void> {
    const realm = await getRealm()
    const existing = realm.objectForPrimaryKey<Drawer>('Drawer', id)
    if (!existing) return

    realm.write(() => {
      Object.assign(existing, partial)
    })
  },

  async delete(id: string): Promise<void> {
    const realm = await getRealm()
    const record = realm.objectForPrimaryKey('Drawer', id)
    if (!record) return

    realm.write(() => {
      realm.delete(record)
    })
  },
}
