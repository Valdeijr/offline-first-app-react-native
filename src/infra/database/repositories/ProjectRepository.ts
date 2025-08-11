import type { Project } from '@/core/types/projectType'
import { getRealm } from '@/infra/database/realm'
import { Alert } from 'react-native'

export const ProjectRepository = {
  async getAll(): Promise<Project[]> {
    const realm = await getRealm()
    const results = realm.objects<Project>('Project')
    return results.map(p => ({ ...p }))
  },

  async getById(id: string): Promise<Project | null> {
    const realm = await getRealm()
    const result = realm.objectForPrimaryKey<Project>('Project', id)
    return result ? { ...result } : null
  },

  async getByDvt(dvtNumber: string): Promise<Project | null> {
    try {
      const realm = await getRealm()
      const result = realm.objects<Project>('Project').filtered('dvtNumber == $0', dvtNumber)[0]
      return result ? ({ ...(result.toJSON?.() ?? result) } as Project) : null
    } catch (err) {
      Alert.alert('Erro ao criar coluna', `Error: ${err}`)
      return null
    }
  },

  async getUnsynced(): Promise<Project[]> {
    const realm = await getRealm()
    const results = realm.objects<Project>('Project').filtered('synced == false')
    return results.map(p => ({ ...p }))
  },

  async create(data: Project): Promise<void> {
    try {
      const realm = await getRealm()
      realm.write(() => {
        realm.create('Project', data, true)
      })
    } catch (err) {
      Alert.alert('Erro ao criar projeto', `Error: ${err}`)
    }
  },

  async update(id: string, partial: Partial<Project>): Promise<void> {
    const realm = await getRealm()
    const existing = realm.objectForPrimaryKey<Project>('Project', id)
    if (!existing) return

    realm.write(() => {
      Object.assign(existing, partial)
    })
  },

  async delete(id: string): Promise<void> {
    const realm = await getRealm()
    const record = realm.objectForPrimaryKey('Project', id)
    if (!record) return

    realm.write(() => {
      realm.delete(record)
    })
  },
}
