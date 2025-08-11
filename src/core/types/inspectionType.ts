import type { StatusQualityControl } from './qualityControlTypes'

export type Inspection = {
  id: string
  status: StatusQualityControl
  initialTime?: Date
  finalTime?: Date
  photo: string[]
  columnId: string
  drawerId?: string

  createdAt: Date
  updatedAt: Date
  synced: boolean

  //Apenas IDs
  sprints?: string[]
}

export type InspectionResponse = {
  inspections: Inspection[]
  count: number
}
