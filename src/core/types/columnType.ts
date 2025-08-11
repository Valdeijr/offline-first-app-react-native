import { color } from '@/ui/themes/colors'
import type { StatusQualityControl } from './qualityControlTypes'

export type ColumnFlag =
  | 'ReleasedForInspection'
  | 'ReleasedForShipping'
  | 'Reprocessing'
  | 'Blocked'
  | 'ReleasedForTesting'
  | 'WaitingForComponent'
  | 'WaitingForProject'
  | 'InProgress'

export const columnFlagLabels: Record<ColumnFlag, string> = {
  ReleasedForInspection: 'Liberado para Inspeção',
  ReleasedForShipping: 'Liberado para Expedição',
  Reprocessing: 'Retrabalho',
  Blocked: 'Bloqueado',
  ReleasedForTesting: 'Liberado para Teste',
  WaitingForComponent: 'Aguardando Componente',
  WaitingForProject: 'Aguardando Projeto',
  InProgress: 'Em Progresso',
}

export function getColumnFlagLabel(flag: ColumnFlag): string {
  return columnFlagLabels[flag]
}

export const columnFlagColors: Record<ColumnFlag, string> = {
  ReleasedForInspection: color.flag.orange,
  ReleasedForShipping: color.flag.red,
  Reprocessing: color.flag.green,
  Blocked: color.flag.yellow,
  ReleasedForTesting: color.flag.blue,
  WaitingForComponent: color.flag.green,
  WaitingForProject: color.flag.green,
  InProgress: color.flag.green,
}

export function getStepStatusColor(status: ColumnFlag): string {
  return columnFlagColors[status]
}

export type Column = {
  id: string
  projectId?: string
  dvtFull: string
  os: string
  norm: string
  panelType: string
  areaName: string
  status: StatusQualityControl
  panelDescription: string
  flag: ColumnFlag

  createdAt: Date
  updatedAt: Date
  synced: boolean

  //Apenas IDs
  drawers?: string[]
  inspections?: string[]
}

export type ColumnResponse = {
  columns: Column[]
  count: number
}
