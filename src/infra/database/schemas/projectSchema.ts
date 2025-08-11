export const projectSchema: Realm.ObjectSchema = {
  name: 'Project',
  primaryKey: 'id',
  properties: {
    id: 'string',
    client: 'string',
    dvtNumber: 'string',
    // dvtNumber: { type: 'string', indexed: true },
    status: 'string',
    totalPanels: 'string',
    projectManagerId: 'string?',

    createdAt: 'date',
    updatedAt: 'date',
    synced: { type: 'bool', default: 'false' },

    //Apenas IDs
    columns: { type: 'list', objectType: 'string' },
  },
}
