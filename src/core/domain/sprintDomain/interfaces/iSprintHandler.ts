// core/repositories/iSprintHandler.ts

import type { Step } from '../../../types/stepType'

export interface ISprintHandler {
  readonly name: string
  generateSteps(sprintId: string): Step[]
}
