import type { StatusQualityControl } from './qualityControlTypes'

export type Project = {
  id: string
  client: string
  dvtNumber: string
  status: StatusQualityControl
  totalPanels: string
  projectManagerId: string
  managerName?: string

  createdAt: Date
  updatedAt: Date
  synced: boolean

  //Apenas IDs
  columns?: string[]
}

export type ProjectResponse = {
  projects: Project[]
  count: number
}
