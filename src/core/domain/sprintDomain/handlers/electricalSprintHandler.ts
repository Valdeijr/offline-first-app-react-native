// core/repositories/electricalSprintHandler.ts
import { v4 as uuid } from 'uuid'
import type { Step } from '../../../types/stepType'
import type { ISprintHandler } from '../interfaces/iSprintHandler'

export class ElectricalSprintHandler implements ISprintHandler {
  public readonly name = 'Elétrica'

  generateSteps(sprintId: string): Step[] {
    return [
      {
        id: uuid(),
        referenceId: '01E',
        description: 'Verificar continuidade elétrica dos cabos em perfeitas condições (ponto a ponto)',
        status: 'Started',
        tag: 'Inspeção visual',
        synced: false,
        sprintId: sprintId,
        createdAt: new Date(),
        updatedAt: new Date(),
        pendencies: [],
      },
      {
        id: uuid(),
        referenceId: '02E',
        description: 'Verificar identificação dos cabos (cor, fita, anilha, etc)',
        status: 'Started',
        tag: 'Inspeção visual',
        synced: false,
        sprintId: sprintId,
        createdAt: new Date(),
        updatedAt: new Date(),
        pendencies: [],
      },
      {
        id: uuid(),
        referenceId: '03E',
        description: 'Verificar crimpagem dos terminais',
        status: 'Started',
        tag: 'Inspeção visual',
        synced: false,
        sprintId: sprintId,
        createdAt: new Date(),
        updatedAt: new Date(),
        pendencies: [],
      },
      {
        id: uuid(),
        referenceId: '04E',
        description: 'Verificar aperto, torque e lacre dos parafusos e conexões elétricas',
        status: 'Started',
        tag: 'Inspeção visual',
        synced: false,
        sprintId: sprintId,
        createdAt: new Date(),
        updatedAt: new Date(),
        pendencies: [],
      },
      {
        id: uuid(),
        referenceId: '05E',
        description:
          'Verificar conexão do aterramento dos equipamentos do painel (disjuntores, seccionadoras, inversores, tampas móveis etc)',
        status: 'Started',
        tag: 'Inspeção visual e medição',
        synced: false,
        sprintId: sprintId,
        createdAt: new Date(),
        updatedAt: new Date(),
        pendencies: [],
      },
      {
        id: uuid(),
        referenceId: '06E',
        description: 'Verificar proteção contra choque elétrico (partes vivas expostas)',
        status: 'Started',
        tag: 'Inspeção visual',
        synced: false,
        sprintId: sprintId,
        createdAt: new Date(),
        updatedAt: new Date(),
        pendencies: [],
      },
      {
        id: uuid(),
        referenceId: '07E',
        description: 'Liberado para finalização e acabamento.',
        status: 'Started',
        tag: 'Inspeção visual e medição',
        synced: false,
        sprintId: sprintId,
        createdAt: new Date(),
        updatedAt: new Date(),
        pendencies: [],
      },
    ]
  }
}
