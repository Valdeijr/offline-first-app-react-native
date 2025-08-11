export const inspectionSchema: Realm.ObjectSchema = {
  name: 'Inspection',
  primaryKey: 'id',
  properties: {
    id: 'string',
    status: 'string',
    initialTime: 'date?',
    finalTime: 'date?',
    photo: { type: 'list', objectType: 'string' },
    columnId: 'string',
    drawerId: 'string?',

    createdAt: 'date',
    updatedAt: 'date',
    synced: { type: 'bool', default: 'false' },

    //Apenas IDs
    sprints: { type: 'list', objectType: 'string' },
  },
}
