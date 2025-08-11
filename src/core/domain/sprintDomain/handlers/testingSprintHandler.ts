// core/repositories/testingSprintHandler.ts

import type { FunctionalStep, Step } from '@/core/types/stepType'
import { v4 as uuid } from 'uuid'

import type { AmbientData, DielectricTest, Equipment } from '@/core/types/testingInterface'
import type { ISprintHandler } from '../interfaces/iSprintHandler'

export class TestingSprintHandler implements ISprintHandler {
  public readonly name = 'Testes'

  generateSteps(sprintId: string): Step[] {
    const steps: Step[] = [
      {
        id: uuid(),
        referenceId: '01T',
        description:
          'Cadastrar equipamentos utilizados no ensaio (megohmetro, hipot, multimetro, termohidrometro, outros)',
        status: 'Started',
        tag: 'Recursos',
        synced: false,
        sprintId: sprintId,
        createdAt: new Date(),
        updatedAt: new Date(),
        pendencies: [],
      },
      {
        id: uuid(),
        referenceId: '02T',
        description: 'Coletar temperatura e umidade do ambiente com termohidrometro',
        status: 'Started',
        tag: 'Fatores ambientais',
        synced: false,
        sprintId: sprintId,
        createdAt: new Date(),
        updatedAt: new Date(),
        pendencies: [],
      },
      {
        id: uuid(),
        referenceId: '03T',
        description: 'Realizar ensaio dielétrico com equipamentos cadastrados',
        status: 'Started',
        tag: 'Dielétrico',
        synced: false,
        sprintId: sprintId,
        createdAt: new Date(),
        updatedAt: new Date(),
        pendencies: [],
      },
      {
        id: uuid(),
        referenceId: '04T',
        description: 'Verificar a tensão no barramento e cabos de potência (medição)',
        status: 'Started',
        tag: 'Funcional',
        synced: false,
        sprintId: sprintId,
        createdAt: new Date(),
        updatedAt: new Date(),
        pendencies: [],
      },
      {
        id: uuid(),
        referenceId: '05T',
        description: 'Verificar a tensão nos cabos de comando (medição)',
        status: 'Started',
        tag: 'Funcional',
        synced: false,
        sprintId: sprintId,
        createdAt: new Date(),
        updatedAt: new Date(),
        pendencies: [],
      },
      {
        id: uuid(),
        referenceId: '06T',
        description: 'Verificar a tensão no circuito de medição (medição)',
        status: 'Started',
        tag: 'Funcional',
        synced: false,
        sprintId: sprintId,
        createdAt: new Date(),
        updatedAt: new Date(),
        pendencies: [],
      },
      {
        id: uuid(),
        referenceId: '07T',
        description: 'Energizar cabos de comando e verificar o funcionamento conforme diagrama do projeto',
        status: 'Started',
        tag: 'Funcional',
        synced: false,
        sprintId: sprintId,
        createdAt: new Date(),
        updatedAt: new Date(),
        pendencies: [],
      },
      {
        id: uuid(),
        referenceId: '08T',
        description: 'Ajustar proteções dos disjuntores e relés de proteção conforme projeto',
        status: 'Started',
        tag: 'Funcional',
        synced: false,
        sprintId: sprintId,
        createdAt: new Date(),
        updatedAt: new Date(),
        pendencies: [],
      },
      {
        id: uuid(),
        referenceId: '09T',
        description: 'Ajustar proteções dos motores nos drives, soft starters e relés de sobrecarga conforme projeto',
        status: 'Started',
        tag: 'Funcional',
        synced: false,
        sprintId: sprintId,
        createdAt: new Date(),
        updatedAt: new Date(),
        pendencies: [],
      },
      {
        id: uuid(),
        referenceId: '10T',
        description: 'Verificar se todos os acionamentos estão funcionando de acordo com projeto',
        status: 'Started',
        tag: 'Funcional',
        synced: false,
        sprintId: sprintId,
        createdAt: new Date(),
        updatedAt: new Date(),
        pendencies: [],
      },
      {
        id: uuid(),
        referenceId: '11T',
        description: 'Verificar materiais avulsos (quantidade, descrição, fabricante, etc)',
        status: 'Started',
        tag: 'Materiais avulsos',
        synced: false,
        sprintId: sprintId,
        createdAt: new Date(),
        updatedAt: new Date(),
        pendencies: [],
      },
      {
        id: uuid(),
        referenceId: '12T',
        description: 'Verificar materiais sobressalentes (quantidade, descrição, fabricante, etc)',
        status: 'Started',
        tag: 'Materiais avulsos',
        synced: false,
        sprintId: sprintId,
        createdAt: new Date(),
        updatedAt: new Date(),
        pendencies: [],
      },
      {
        id: uuid(),
        referenceId: '13T',
        description:
          'Verificar textos de plaquetas alinhadas e corretamente descritas (retirar marcações de fornecedores)',
        status: 'Started',
        tag: 'Verificação final',
        synced: false,
        sprintId: sprintId,
        createdAt: new Date(),
        updatedAt: new Date(),
        pendencies: [],
      },
      {
        id: uuid(),
        referenceId: '14T',
        description: 'Verificar limpeza (aspirado, marcas de caneta, etc)',
        status: 'Started',
        tag: 'Verificação final',
        synced: false,
        sprintId: sprintId,
        createdAt: new Date(),
        updatedAt: new Date(),
        pendencies: [],
      },
      {
        id: uuid(),
        referenceId: '15T',
        description: 'Realizar registro fotográfico do painel (externo, interno, componentes avulsos)',
        status: 'Started',
        tag: 'Verificação final',
        synced: false,
        sprintId: sprintId,
        createdAt: new Date(),
        updatedAt: new Date(),
        pendencies: [],
      },
    ]
    return steps
  }

  generateAmbientData(): AmbientData {
    return {
      temperature: 0,
      humidity: 0,
    }
  }

  generateEquipments(): Equipment[] {
    return []
  }

  generateDielectricTests(equipments: Equipment[]): DielectricTest[] {
    const eligible = equipments.filter(e => ['megohmetro', 'hipot', 'multimetro'].includes(e.type))

    if (eligible.length === 0) {
      throw new Error('Nenhum equipamento válido para ensaio dielétrico foi cadastrado.')
    }

    return eligible.map(eq => ({
      id: `dielectric-${eq.id}`,
      equipmentId: eq.id,
      measurementRS: 0,
      measurementRT: 0,
      measurementST: 0,
      measurementRST: 0,
    }))
  }

  generateFunctionalSteps(): FunctionalStep[] {
    return [] // Usar para sobrescrever os steps com valores medidos se quiser separá-los
  }
}
