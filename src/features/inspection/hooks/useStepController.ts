import type { PendencyStatus } from '@/core/types/pendencyType'
import type { Photo } from '@/core/types/photoType'
import type { Step, StepStatus } from '@/core/types/stepType'
import { savePhotosToRealm } from '@/features/take-photos/services/savePhotosToRealm'

import { PendencyRepository } from '@/infra/database/repositories/PendencyRepository'
import { StepRepository } from '@/infra/database/repositories/StepRepository'
import { usePhotoStore } from '@/infra/store/usePhotoStore'
import { useSprintStore } from '@/infra/store/useSprintStore'
import { useUserStore } from '@/infra/store/useUserStore'
import { useCallback, useMemo } from 'react'
import { v4 as uuid } from 'uuid'

export function useStepController() {
  const { current, setCurrent } = useSprintStore()
  const { user } = useUserStore()
  const { clearPhotosByContext } = usePhotoStore()

  const sortedSteps = useMemo(() => {
    return current?.steps?.slice().sort((a, b) => a.referenceId.localeCompare(b.referenceId)) || []
  }, [current?.steps])

  const getNextStep = useCallback((): Step | undefined => {
    return sortedSteps.find(step => step.status === 'Started')
  }, [sortedSteps])

  const getNonConformingSteps = useCallback((): Step[] => {
    return sortedSteps.filter(step => step.status === 'NonConforming')
  }, [sortedSteps])

  const markStepAsViewed = useCallback(
    async (step: Step) => {
      if (!step.initialTime) {
        await StepRepository.update(step.id, {
          initialTime: new Date(),
          // synced: false,
          // updatedAt: new Date(),
        })
        // atualiza Zustand
        const updatedSteps = current?.steps.map(s => (s.id === step.id ? { ...s, initialTime: new Date() } : s))
        if (updatedSteps && current?.type) {
          setCurrent({ ...current, steps: updatedSteps, type: current.type })
        }
      }
    },
    [current]
  )

  const updateStepReportStatus = useCallback(
    async (stepId: string, newStatus: StepStatus) => {
      const foundStep = StepRepository.getById(stepId)
      if (!foundStep) return

      await StepRepository.update(stepId, {
        status: newStatus,
        finalTime: new Date(),
        stepCollaboratorExecutedId: user?.id,
        synced: false,
        updatedAt: new Date(),
      })
      // Atualiza Zustand
      const updatedSteps = current?.steps.map(s =>
        s.id === stepId ? { ...s, status: newStatus, finalTime: new Date() } : s
      )
      if (updatedSteps && current?.type) setCurrent({ ...current, steps: updatedSteps, type: current.type })
    },
    [user, current]
  )

  const updateStepAndCreatePendency = useCallback(
    async (
      stepId: string,
      stepStatus: StepStatus,
      description: string,
      manufacturerCode: string,
      tag: string,
      photos: Photo[]
    ) => {
      const pendencyId = uuid()
      const status: PendencyStatus = 'Pending'

      if (stepStatus !== 'Holding' && stepStatus !== 'NonConforming') {
        await updateStepReportStatus(stepId, stepStatus)
        return pendencyId
      }

      await savePhotosToRealm(photos, pendencyId, () => clearPhotosByContext(stepId))
      console.log('Fotos salvas no Realm e removidas do zustand')

      await PendencyRepository.create({
        id: pendencyId,
        description,
        stepId,
        status,
        tag,
        manufacturerCode,
        photo: [],
        pendencyCollaboratorExecutedId: user?.id ?? '',
        initialTime: new Date(),
        createdAt: new Date(),
        updatedAt: new Date(),
        synced: false,
      })

      await updateStepReportStatus(stepId, stepStatus)
    },
    []
  )

  return {
    getNextStep,
    getNonConformingSteps,
    markStepAsViewed,
    updateStepReportStatus,
    updateStepAndCreatePendency,
    sortedSteps,
  }
}
