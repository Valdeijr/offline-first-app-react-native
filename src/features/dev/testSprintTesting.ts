import { TestingSprintHandler } from '@/core/domain/sprintDomain/handlers/testingSprintHandler'
import { TestingSprintInstance } from '@/core/domain/sprintDomain/interfaces/testingSprint'

export const runTestingSprintSimulation = () => {
  const handler = new TestingSprintHandler()

  const sprint = new TestingSprintInstance(handler)
  sprint.kind = 'testes'
  sprint.ambient = handler.generateAmbientData()
  sprint.equipments = handler.generateEquipments()

  // Simula adição de equipamentos
  sprint.equipments.push({
    id: 'eq1',
    name: 'Megôhmetro',
    type: 'megohmetro',
    serialNumber: 'SN123',
    calibrationDate: '2024-11-10',
  })

  sprint.dielectricTests = handler.generateDielectricTests(sprint.equipments)
  sprint.functionalSteps = handler.generateFunctionalSteps()

  console.log('🧪 Sprint de Testes criada:')
  console.log(
    '➡️  Steps:',
    sprint.steps.map(s => s.description)
  )
  console.log('🌡️  Ambient:', sprint.ambient)
  console.log('🔧 Equipamentos:', sprint.equipments)
  console.log('⚡ Ensaios dielétricos:', sprint.dielectricTests)
  console.log('🔌 Ensaios funcionais:', sprint.functionalSteps)
}
