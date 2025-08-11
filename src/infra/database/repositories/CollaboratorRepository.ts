import type { Collaborator } from '@/core/types/collaboratorType'
import { getRealm } from '@/infra/database/realm'

export const CollaboratorRepository = {
  async getAll(): Promise<Collaborator[]> {
    const realm = await getRealm()
    const results = realm.objects<Collaborator>('Collaborator')
    return results.map(collab => ({ ...collab }))
  },

  async getById(id: string): Promise<Collaborator | null> {
    const realm = await getRealm()
    const collab = realm.objectForPrimaryKey<Collaborator>('Collaborator', id)
    return collab ? { ...collab } : null
  },

  async getByCode(codeMega: string): Promise<Collaborator | null> {
    const realm = await getRealm()
    const collab = realm.objects<Collaborator>('Collaborator').filtered('codeMega == $0', codeMega.toString())[0]
    return collab ? { ...collab } : null
  },
}
