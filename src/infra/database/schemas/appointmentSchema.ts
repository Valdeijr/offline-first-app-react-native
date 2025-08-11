export const appointmentSchema: Realm.ObjectSchema = {
  name: 'Appointment',
  primaryKey: 'id',
  properties: {
    id: 'string',
    collaboratorId: 'string',
    os: 'string',
    sprint: 'string',
    initialTime: 'date',
    finalTime: 'date',

    createdAt: 'date',
    updatedAt: 'date',
    synced: { type: 'bool', default: 'false' },
  },
}
