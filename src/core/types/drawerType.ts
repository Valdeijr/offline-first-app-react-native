import type { StatusQualityControl } from './qualityControlTypes'

export type Drawer = {
  id: string
  os: string
  status: StatusQualityControl
  columnId: string

  createdAt: Date
  updateAt: Date
  synced: boolean

  //Apenas IDs
  inspections: string[]
}

export type DrawerResponse = {
  drawers: Drawer[]
  count: number
}
