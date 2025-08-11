// core/repositories/sprintFactory.ts

import { DrawerSprintHandler } from './handlers/drawerSprintHandler'
import { ElectricalSprintHandler } from './handlers/electricalSprintHandler'
import { FinishingSprintHandler } from './handlers/finishingSprintHandler'
import { MechanicalSprintHandler } from './handlers/mechanicalSprintHandler'
import { TestingSprintHandler } from './handlers/testingSprintHandler'
import { DefaultSprint } from './interfaces/defaultSprint'
import type { ISprintHandler } from './interfaces/iSprintHandler'
import { TestingSprint } from './interfaces/testingSprint'

// biome-ignore lint/complexity/noStaticOnlyClass: <explanation>
export class SprintFactory {
  static createSprintByHandlerName(name: string) {
    let handler: ISprintHandler
    switch (name.toLowerCase()) {
      case 'mecanica':
        handler = new MechanicalSprintHandler()
        return new DefaultSprint(handler)
      case 'eletrica':
        handler = new ElectricalSprintHandler()
        return new DefaultSprint(handler)
      case 'acabamento':
        handler = new FinishingSprintHandler()
        return new DefaultSprint(handler)
      case 'testes':
        handler = new TestingSprintHandler()
        return new TestingSprint(handler)
      case 'gaveta':
        handler = new DrawerSprintHandler()
        return new DefaultSprint(handler)
      default:
        throw new Error(`Handler não encontrado para tipo: ${name}`)
    }
  }
}
