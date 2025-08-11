// core/domain/sprintBase.ts

import { v4 as uuid } from 'uuid'
import 'react-native-get-random-values'
import type { Pendency } from '../../../types/pendencyType'
import type { StatusQualityControl } from '../../../types/qualityControlTypes'
import type { SprintFlag } from '../../../types/sprintType'
import type { Step } from '../../../types/stepType'
import type { ISprintHandler } from '../interfaces/iSprintHandler'

export abstract class SprintBase {
  public readonly id: string
  public readonly createdAt: Date
  public readonly handler: ISprintHandler
  public status: StatusQualityControl
  public steps: Step[]
  public pendencies: Pendency[] = []
  public flag: SprintFlag

  constructor(handler: ISprintHandler) {
    this.id = uuid()
    this.createdAt = new Date()
    this.handler = handler
    this.steps = handler.generateSteps(this.id)
    this.status = 'Created'
    this.flag = 'Empty'
  }
}
