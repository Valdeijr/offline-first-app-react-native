export type PendencyStatus = 'Pending' | 'Verified' | 'Adjusted' | 'NotApproved' | 'PendencyOfShipping'

export const pendencyStatusLabel: Record<PendencyStatus, string> = {
  Pending: 'Pendente',
  Verified: 'Verificado',
  Adjusted: 'Ajustado',
  NotApproved: 'Não Aprovado',
  PendencyOfShipping: 'Pendente de Envio',
}

export const getPendencyStatusLabel = (status: PendencyStatus): string => {
  return pendencyStatusLabel[status] || 'Desconhecido'
}

export type Pendency = {
  id: string
  description: string
  status: PendencyStatus
  tag: string
  manufacturerCode: string
  initialTime: Date
  finalTime?: Date
  adjustmentTime?: Date
  photo: string[]
  pendencyCollaboratorExecutedId: string
  pendencyCollaboratorReleasedId?: string
  stepId: string

  createdAt: Date
  updatedAt: Date
  synced: boolean
}

export type PendencyResponse = {
  pendencies: Pendency[]
  count: number
}

export type PendenciesWithSprint = {
  sprintId: string
  sprintName: string
  pendencies: Pendency[]
}[]
