import Realm from 'realm'
import { appointmentSchema } from './schemas/appointmentSchema'
import { collaboratorSchema } from './schemas/collaboratorSchema'
import { columnSchema } from './schemas/columnSchema'
import { drawerSchema } from './schemas/drawerSchema'
import { inspectionSchema } from './schemas/inspectionSchemas'
import { pendencySchema } from './schemas/pendencySchema'
import { photoSchema } from './schemas/photoSchema'
import { projectSchema } from './schemas/projectSchema'
import { sprintSchema } from './schemas/sprintSchema'
import { stepsSchema } from './schemas/stepsSchema'

const SCHEMA_VERSION = 5 // Current preview version of the schema
const SCHEMAS = [
  collaboratorSchema,
  projectSchema,
  columnSchema,
  drawerSchema,
  inspectionSchema,
  sprintSchema,
  stepsSchema,
  appointmentSchema,
  pendencySchema,
  photoSchema,
]

export const getRealm = async (): Promise<Realm> => {
  return await Realm.open({
    schema: SCHEMAS,
    schemaVersion: SCHEMA_VERSION,
  })
}

export async function realmFileLocate() {
  console.log('[Realm] Realm path:', Realm.defaultPath)
}

export async function resetRealm() {
  try {
    Realm.deleteFile({ schema: SCHEMAS })
    console.log('[Realm] Banco local resetado com sucesso.')
  } catch (error) {
    console.error('[Realm] Erro ao resetar o banco:', error)
  }
}
