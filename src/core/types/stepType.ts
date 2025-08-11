import { color } from '@/ui/themes/colors'

export type StepStatus = 'Started' | 'NonConforming' | 'Conformed' | 'Holding' | 'NotApplied'

export const stepStatusLabels: Record<StepStatus, string> = {
  Started: 'Iniciado',
  NonConforming: 'Não Conforme',
  Conformed: 'Conforme',
  Holding: 'Em Espera',
  NotApplied: 'Não Aplicável',
}

export const getStepStatusLabel = (status: StepStatus): string => {
  return stepStatusLabels[status] || 'Desconhecido'
}

export const stepStatusColors: Record<StepStatus, string> = {
  Started: color.flag.orange,
  NonConforming: color.flag.red,
  Conformed: color.flag.green,
  Holding: color.flag.orange,
  NotApplied: color.flag.blue,
}

export function getStepStatusColor(status: StepStatus): string {
  return stepStatusColors[status]
}

export type Step = {
  id: string
  description: string
  referenceId: string
  initialTime?: Date
  finalTime?: Date
  status: StepStatus
  tag: string
  photo?: string[]
  stepCollaboratorExecutedId?: string
  sprintId?: string

  createdAt: Date
  updatedAt: Date
  synced: boolean

  // Apenas IDs
  pendencies: string[]

  /*****/
  isFinal?: boolean
}

export interface FunctionalStep extends Step {
  expectedVoltage?: number
  measuredVoltage?: number
}

export type StepResponse = {
  steps: Step[]
  count: number
}
