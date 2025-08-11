import { SprintFactory } from '@/core/domain/sprintDomain/sprintFactory'
import { SprintRepository } from '@/infra/database/repositories/SprintRepository'
import { StepRepository } from '@/infra/database/repositories/StepRepository'
import { useInspectionStore } from '@/infra/store/useInspectionStore'

export async function useReleaseSprint(sprintName: string) {
  const sprint = SprintFactory.createSprintByHandlerName(sprintName)
  // const sprint = new DefaultSprint(handler)

  const { inspectionId } = useInspectionStore.getState()

  const existing = await SprintRepository.getByInspectonId(inspectionId)
  const alreadyExists = existing.some(s => s.name.toLowerCase() === sprintName.toLowerCase())

  if (alreadyExists) return
  console.log('Criar no db')

  const stepsId = sprint.steps.map(step => step.id)

  await SprintRepository.create({
    id: sprint.id,
    name: sprint.handler.name,
    flag: sprint.flag,
    status: sprint.status,
    inspectionId: inspectionId,
    steps: stepsId, //apenas para o banco local
    createdAt: sprint.createdAt,
    updatedAt: new Date(),
    synced: false,
  })

  const stepsCreationPromises = sprint.steps.map(step =>
    StepRepository.create({
      id: step.id,
      description: step.description,
      referenceId: step.referenceId,
      status: step.status,
      tag: step.tag,
      sprintId: step.sprintId,
      pendencies: step.pendencies,
      createdAt: step.createdAt,
      updatedAt: step.updatedAt,
      synced: step.synced,
    })
  )

  await Promise.all(stepsCreationPromises)
}
