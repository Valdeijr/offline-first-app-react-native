import { DefaultSprint } from '@/core/domain/sprintDomain/interfaces/defaultSprint'
import { SprintFactory } from '@/core/domain/sprintDomain/sprintFactory'

export const runDefaultSprintSimulation = () => {
  const handler = SprintFactory.createHandler('mecanica')
  const sprint = new DefaultSprint(handler)

  console.log('🚀 Sprint criada:', sprint.handler.name)
  console.log('📋 Passos:')
  sprint.steps.forEach((step, index) => {
    console.log(`${index + 1}. ${step.description}`)
  })

  // Simula execução de um passo intermediário
  // const stepToComplete = sprint.steps[2] // exemplo: terceiro passo
  // sprint.completeStep(stepToComplete.id, 'conformed' as StepStatus, 42)

  // console.log('Passo completado:')
  // console.log(stepToComplete)

  console.log('Status atual da sprint:', sprint.status)
}
