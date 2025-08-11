export const stepsSchema: Realm.ObjectSchema = {
  name: 'Step',
  primaryKey: 'id',
  properties: {
    id: 'string',
    description: 'string',
    referenceId: 'string',
    initialTime: 'date?',
    finalTime: 'date?',
    tag: 'string',
    status: 'string',
    photo: { type: 'list', objectType: 'string' },
    stepCollaboratorExecutedId: 'string?',
    sprintId: 'string',

    createdAt: 'date',
    updatedAt: 'date',
    synced: { type: 'bool', default: 'false' },

    // Apenas IDs
    pendencies: { type: 'list', objectType: 'string' },
  },
}
