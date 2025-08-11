export const sprintSchema: Realm.ObjectSchema = {
  name: 'Sprint',
  primaryKey: 'id',
  properties: {
    id: 'string',
    name: 'string',
    status: 'string',
    initialTime: 'date?',
    finalTime: 'date?',
    flag: 'string',
    photo: { type: 'list', objectType: 'string' },
    sprintCollaboratorDesignatedId: 'string?',
    inspectionId: 'string',

    createdAt: 'date',
    updatedAt: 'date',
    synced: { type: 'bool', default: 'false' },

    //Apenas IDs
    steps: { type: 'list', objectType: 'string' },

    /*****/
    kind: 'string?',
    ambient: { type: 'list', objectType: 'string' },
    equipments: { type: 'list', objectType: 'string' },
    dielectricTests: { type: 'list', objectType: 'string' },
    functionalSteps: { type: 'list', objectType: 'string' },
  },
}
