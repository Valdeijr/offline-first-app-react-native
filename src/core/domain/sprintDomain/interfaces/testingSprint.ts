// core/domain/defaultSprint.ts

import type { FunctionalStep } from '@/core/types/stepType'
import type { AmbientData, DielectricTest, Equipment } from '@/core/types/testingInterface'
import { SprintBase } from '../base/sprintBase'
import type { ISprintHandler } from './iSprintHandler'

export class TestingSprint extends SprintBase implements TestingSprint {
  kind = 'Testing' as const

  ambient: AmbientData
  equipments: Equipment[]
  dielectricTests: DielectricTest[]
  functionalSteps: FunctionalStep[]

  constructor(handler: ISprintHandler) {
    super(handler)
    this.ambient = { temperature: 0, humidity: 0 }
    this.equipments = []
    this.dielectricTests = []
    this.functionalSteps = []
  }
}
