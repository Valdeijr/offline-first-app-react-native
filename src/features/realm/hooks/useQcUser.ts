import type { PendenciesWithSprint } from '@/core/types/pendencyType'
import {
  DEFAULT_SPRINT_KEYS,
  type SprintCards,
  type SprintFlag,
  type SprintKey,
  nameMap,
} from '@/core/types/sprintType'
import type { StepStatus } from '@/core/types/stepType'
import { InspectionRepository } from '@/infra/database/repositories/InspectionRepository'
import { PendencyRepository } from '@/infra/database/repositories/PendencyRepository'
import { SprintRepository } from '@/infra/database/repositories/SprintRepository'
import { StepRepository } from '@/infra/database/repositories/StepRepository'
import { useInspectionStore } from '@/infra/store/useInspectionStore'

export function useQcUser() {
  async function getQcContext() {
    const { columnId, setInspectionId } = useInspectionStore.getState()

    const inspectionExists = await InspectionRepository.getByColumnId(columnId)
    if (!inspectionExists) {
      console.log('[QC Context] Não foi encontrado inspeção para esta coluna')
      return
    }

    setInspectionId(inspectionExists.id)
    const sprints = await SprintRepository.getByInspectonId(inspectionExists.id)
    if (!sprints || sprints.length === 0) {
      console.log('[QC Context] Não foi encontrado sprints para esta coluna')
      return
    }

    const spritsWithSteps = await Promise.all(
      sprints.map(async sprint => {
        const steps = await StepRepository.getBySprintId(sprint.id)
        return {
          ...sprint,
          steps,
        }
      })
    )

    return { sprints: spritsWithSteps }
  }

  async function mutationContextSprint(context: Awaited<ReturnType<typeof getQcContext>>): Promise<SprintCards[]> {
    return DEFAULT_SPRINT_KEYS.map((key: SprintKey) => {
      const sprint = context?.sprints.find(s => s.name.toLowerCase() === nameMap[key].toLowerCase())

      if (!sprint) {
        return {
          id: '',
          key,
          name: nameMap[key],
          isCreated: false,
          flag: 'Empty',
          steps: { total: 0, done: 0, pending: 0 },
        }
      }

      const total = sprint.steps.length
      const done = sprint.steps.filter(step => step.status === ('Conformed' as StepStatus)).length
      const pending = total - done

      return {
        id: sprint.id,
        key,
        name: sprint.name,
        isCreated: true,
        flag: sprint.flag as SprintFlag,
        createdAt: sprint.createdAt,
        steps: { total, done, pending },
      }
    })
  }

  async function getQcContextPendencyOfInspection(): Promise<PendenciesWithSprint> {
    const { columnId } = useInspectionStore.getState()
    const inspection = await InspectionRepository.getByColumnId(columnId)

    if (!inspection) {
      console.log('[QC Context] Não foi encontrado inspeção para esta coluna')
      return []
    }

    const sprints = await SprintRepository.getByInspectonId(inspection.id)

    if (!sprints || sprints.length === 0) {
      console.log('[QC Context] Não foi encontrado sprints para esta coluna')
      return []
    }

    const pendencies = await Promise.all(
      sprints.map(async sprint => {
        const stepsIds = await (await StepRepository.getBySprintId(sprint.id)).map(s => s.id)
        const flatedPendencies = (
          await Promise.all(stepsIds.map(async i => await PendencyRepository.getByStepId(i)))
        ).flat()
        const filteredPendencies = flatedPendencies.filter(p => stepsIds.includes(p.stepId))
        return { sprint, filteredPendencies }
      })
    )
    return pendencies.map(({ sprint, filteredPendencies }) => ({
      sprintId: sprint.id,
      sprintName: sprint.name,
      pendencies: filteredPendencies,
    }))
  }

  return { getQcContext, mutationContextSprint, getQcContextPendencyOfInspection }
}
