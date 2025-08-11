import type { Step } from '@/core/types/stepType'
import { getRealm } from '@/infra/database/realm'

export const StepRepository = {
  async getAll(): Promise<Step[]> {
    const realm = await getRealm()
    const results = realm.objects<Step>('Step')
    return results.map(s => ({ ...s }))
  },

  async getById(id: string): Promise<Step | null> {
    const realm = await getRealm()
    const result = realm.objectForPrimaryKey<Step>('Step', id)
    return result ? { ...result } : null
  },

  async getBySprintId(sprintId: string): Promise<Step[]> {
    const realm = await getRealm()
    const result = realm.objects<Step>('Step').filtered('sprintId == $0', sprintId)
    return result.map(s => ({ ...s }))
  },

  async getUnsynced(): Promise<Step[]> {
    const realm = await getRealm()
    const results = realm.objects<Step>('Step').filtered('synced == false')
    return results.map(s => ({ ...s }))
  },

  async create(data: Step): Promise<void> {
    try {
      console.log(data)
      const realm = await getRealm()
      realm.write(() => {
        realm.create('Step', data, true)
      })
    } catch (error) {
      console.error(error)
    }
  },

  async update(id: string, partial: Partial<Step>): Promise<void> {
    const realm = await getRealm()
    const existing = realm.objectForPrimaryKey<Step>('Step', id)
    if (!existing) return

    realm.write(() => {
      Object.assign(existing, partial)
    })
  },

  async delete(id: string): Promise<void> {
    const realm = await getRealm()
    const record = realm.objectForPrimaryKey('Step', id)
    if (!record) return

    realm.write(() => {
      realm.delete(record)
    })
  },
}
