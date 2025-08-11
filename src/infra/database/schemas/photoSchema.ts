export const photoSchema: Realm.ObjectSchema = {
  name: 'Photo',
  primaryKey: 'id',
  properties: {
    id: 'string',
    uri: 'string',
    areaDescription: 'string',
    areaNumber: 'string',
    panelType: 'string',
    os: 'string',
    contextId: 'string',
    entityType: 'string',
    entityId: 'string?',

    createdAt: 'date',
    updatedAt: 'date',
    synced: { type: 'bool', default: 'false' },
  },
}
