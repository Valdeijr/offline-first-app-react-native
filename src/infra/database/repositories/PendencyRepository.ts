import type { Pendency } from '@/core/types/pendencyType'
import { getRealm } from '@/infra/database/realm'

export const PendencyRepository = {
  async getAll(): Promise<Pendency[]> {
    const realm = await getRealm()
    const results = realm.objects<Pendency>('Pendency')
    return results.map(p => ({ ...p }))
  },

  async getById(id: string): Promise<Pendency | null> {
    const realm = await getRealm()
    const result = realm.objectForPrimaryKey<Pendency>('Pendency', id)
    return result ? { ...result } : null
  },

  async getByStepId(stepId: string): Promise<Pendency[]> {
    const realm = await getRealm()
    const result = realm.objects<Pendency>('Pendency').filtered('stepId == $0', stepId)
    return result.map(p => ({ ...p }))
  },

  async create(data: Pendency): Promise<void> {
    try {
      const realm = await getRealm()
      realm.write(() => {
        realm.create('Pendency', data, true)
      })
    } catch (err) {
      console.error('Erro ao criar no realm', err)
    }
  },

  async update(id: string, partial: Partial<Pendency>): Promise<void> {
    const realm = await getRealm()
    const existing = realm.objectForPrimaryKey<Pendency>('Pendency', id)
    if (!existing) return

    realm.write(() => {
      Object.assign(existing, partial)
    })
  },

  async delete(id: string): Promise<void> {
    const realm = await getRealm()
    const record = realm.objectForPrimaryKey<Pendency>('Pendency', id)
    if (!record) return

    realm.write(() => {
      realm.delete(record)
    })
  },
}
