export type EntityType = 'Sprint' | 'Step' | 'Inspection' | 'Pendency'

export type Photo = {
  id: string
  uri: string

  contextId: string
  areaDescription: string
  areaNumber: string
  panelType: string
  os: string

  entityType: EntityType
  entityId?: string

  synced: boolean
  createdAt?: Date
  updatedAt?: Date
}
