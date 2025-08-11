export const drawerSchema: Realm.ObjectSchema = {
  name: 'Drawer',
  primaryKey: 'id',
  properties: {
    id: 'string',
    os: 'string',
    status: 'string',
    columnId: 'string',

    createdAt: 'date',
    updatedAt: 'date',
    synced: { type: 'bool', default: 'false' },

    //Apenas IDs
    inspections: { type: 'list', objectType: 'string' },
  },
}
