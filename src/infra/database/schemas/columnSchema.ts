export const columnSchema: Realm.ObjectSchema = {
  name: 'Column',
  primaryKey: 'id',
  properties: {
    id: 'string',
    projectId: 'string?',
    dvtFull: 'string',
    os: 'string',
    norm: 'string',
    panelType: 'string',
    areaName: 'string',
    status: 'string',
    panelDescription: 'string',
    flag: 'string',

    createdAt: 'date',
    updatedAt: 'date',
    synced: { type: 'bool', default: 'false' },

    //Apenas IDs
    drawers: { type: 'list', objectType: 'string' },
    inspections: { type: 'list', objectType: 'string' },
  },
}
