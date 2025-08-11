import type Realm from 'realm'

export function safeCreate<T extends object>(realm: Realm, schemaName: string, data: T): void {
  const schemaExists = realm.schema.find(s => s.name === schemaName)
  if (!schemaExists) {
    throw new Error(`Schema ${schemaName} não encontrado no Realm.`)
  }
  realm.create(schemaName, data as any, true)
}
