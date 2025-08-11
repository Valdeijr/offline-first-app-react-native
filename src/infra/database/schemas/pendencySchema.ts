export const pendencySchema: Realm.ObjectSchema = {
  name: 'Pendency',
  primaryKey: 'id',
  properties: {
    id: 'string',
    description: 'string',
    status: 'string',
    tag: 'string',
    manufacturerCode: 'string',
    initialTime: 'date',
    finalTime: 'date?',
    adjustmentTime: 'date?',
    photo: { type: 'list', objectType: 'string' },
    pendencyCollaboratorExecutedId: 'string',
    pendencyCollaboratorReleasedId: 'string?',
    stepId: 'string',

    createdAt: 'date',
    updatedAt: 'date',
    synced: { type: 'bool', default: 'false' },
  },
}
