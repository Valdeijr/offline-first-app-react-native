import type { Column } from '@/core/types/columnType'
import type { Project } from '@/core/types/projectType'
import { getRealm } from '@/infra/database/realm'
import { Alert } from 'react-native'

export const ColumnRepository = {
  async getAll(): Promise<Column[]> {
    const realm = await getRealm()
    const results = realm.objects<Column>('Column')
    return results.map(c => ({ ...c }))
  },

  async getById(id: string): Promise<Column | null> {
    const realm = await getRealm()
    const result = realm.objectForPrimaryKey<Column>('Column', id)
    return result ? { ...result } : null
  },

  async getByOs(os: number): Promise<Column | null> {
    try {
      const realm = await getRealm()
      const result = realm.objects<Column>('Column').filtered('os == $0', os.toString())[0]
      return result ? ({ ...(result.toJSON?.() ?? result) } as Column) : null
    } catch (err) {
      Alert.alert('Erro ao buscar coluna', `Error: ${err}`)
      return null
    }
  },

  async getColumnsForProject(project: Project): Promise<Column[]> {
    const realm = await getRealm()
    return (
      realm
        .objects<Column>('Column')
        // biome-ignore lint/style/noUnusedTemplateLiteral: <explanation>
        .filtered(`id IN $0`, project.columns)
        .toJSON() as Column[]
    )
  },

  async getUnsynced(): Promise<Column[]> {
    const realm = await getRealm()
    const results = realm.objects<Column>('Column').filtered('synced == false')
    return results.map(c => ({ ...c }))
  },

  async create(data: Column): Promise<void> {
    try {
      const realm = await getRealm()
      realm.write(() => {
        realm.create('Column', data, true)
      })
    } catch (err) {
      Alert.alert('Erro ao criar coluna', `Error: ${err}`)
    }
  },

  async update(id: string, partial: Partial<Column>): Promise<void> {
    const realm = await getRealm()
    const existing = realm.objectForPrimaryKey<Column>('Column', id)
    if (!existing) return

    realm.write(() => {
      Object.assign(existing, partial)
    })
  },

  async delete(id: string): Promise<void> {
    const realm = await getRealm()
    const record = realm.objectForPrimaryKey('Column', id)
    if (!record) return

    realm.write(() => {
      realm.delete(record)
    })
  },
}
