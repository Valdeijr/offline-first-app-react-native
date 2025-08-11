// core/domain/defaultSprint.ts

import { SprintBase } from '../base/sprintBase'
import type { ISprintHandler } from './iSprintHandler'

export class DefaultSprint extends SprintBase implements DefaultSprint {
  kind = 'Default' as const
  // biome-ignore lint/complexity/noUselessConstructor: <explanation>
  constructor(handler: ISprintHandler) {
    super(handler)
  }
}
