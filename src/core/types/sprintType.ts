import { color } from '@/ui/themes/colors'
import type { StatusQualityControl } from './qualityControlTypes'
import type { FunctionalStep } from './stepType'
import type { AmbientData, DielectricTest, Equipment } from './testingInterface'

export type SprintFlag = 'Green' | 'Yellow' | 'Red' | 'Empty'

export const sprintStatusColors: Record<SprintFlag, string> = {
  Green: color.flag.green,
  Yellow: color.flag.yellow,
  Red: color.flag.red,
  Empty: color.background,
}

export function getSprintStatusColor(status: SprintFlag): string {
  return sprintStatusColors[status]
}

export type SprintKind = 'Default' | 'Testing'

export const DEFAULT_SPRINT_KEYS = ['mecanica', 'eletrica', 'acabamento', 'testes']
export type SprintKey = (typeof DEFAULT_SPRINT_KEYS)[number]
export const nameMap: Record<SprintKey, string> = {
  mecanica: 'Mecânica',
  eletrica: 'Elétrica',
  acabamento: 'Acabamento',
  testes: 'Testes',
}

export type Sprint = {
  id: string
  name: string
  status: StatusQualityControl
  initialTime?: Date
  finalTime?: Date
  flag: SprintFlag
  photo?: string[]
  sprintCollaboratorDesignatedId?: string
  inspectionId: string

  createdAt: Date
  updatedAt: Date
  synced: boolean

  // Apenas IDs
  steps: string[]

  /*****/
  kind?: SprintKind
  ambient?: AmbientData
  equipments?: Equipment[]
  dielectricTests?: DielectricTest[]
  functionalSteps?: FunctionalStep[]
}

export type SprintResponse = {
  sprints: Sprint[]
  count: number
}

export type SprintCards = {
  id: string
  key: string
  name: string
  isCreated: boolean
  flag?: SprintFlag
  createdAt?: Date
  steps?: {
    total: number
    done: number
    pending: number
  }
}
