// core/repositories/drawerSprintHandler.ts
import { v4 as uuid } from 'uuid'
import type { Step } from '../../../types/stepType'
import type { ISprintHandler } from '../interfaces/iSprintHandler'

export class DrawerSprintHandler implements ISprintHandler {
  public readonly name = 'Gaveta'

  generateSteps(sprintId: string): Step[] {
    return [
      {
        id: uuid(),
        referenceId: '01G',
        description:
          'Verificar materiais e componentes conforme especificado no projeto (quantidade, descrição, fabricante, condição de uso, tag, etc)',
        status: 'Started',
        tag: 'Visual inspection',
        synced: false,
        sprintId: sprintId,
        createdAt: new Date(),
        updatedAt: new Date(),
        pendencies: [],
      },
      {
        id: uuid(),
        referenceId: '02G',
        description: 'Verificar continuidade elétrica dos cabos em perfeitas condições (ponto a ponto)',
        status: 'Started',
        tag: 'Visual inspection',
        synced: false,
        sprintId: sprintId,
        createdAt: new Date(),
        updatedAt: new Date(),
        pendencies: [],
      },
      {
        id: uuid(),
        referenceId: '03G',
        description: 'Verificar identificação da TAG (OS, SE ou CM, CCM, Coluna, Gaveta)',
        status: 'Started',
        tag: 'Visual inspection',
        synced: false,
        sprintId: sprintId,
        createdAt: new Date(),
        updatedAt: new Date(),
        pendencies: [],
      },
      {
        id: uuid(),
        referenceId: '04G',
        description: 'Liberado para testes',
        status: 'Started',
        tag: 'Inspeção visual',
        synced: false,
        sprintId: sprintId,
        createdAt: new Date(),
        updatedAt: new Date(),
        pendencies: [],
      },
    ]
  }
}
