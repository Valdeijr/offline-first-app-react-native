export const collaboratorSchema: Realm.ObjectSchema = {
  name: 'Collaborator',
  primaryKey: 'id',
  properties: {
    id: 'string',
    name: 'string',
    email: 'string',
    codeMega: 'string',
    department: 'string',
    role: 'string',
  },
}
