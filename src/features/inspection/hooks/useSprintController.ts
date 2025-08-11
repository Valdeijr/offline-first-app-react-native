import { SprintRepository } from '@/infra/database/repositories/SprintRepository'
import { StepRepository } from '@/infra/database/repositories/StepRepository'
import { useSprintStore } from '@/infra/store/useSprintStore'
import { useCallback } from 'react'
import { Alert } from 'react-native'

export function useSprintController() {
  const markSprintAsStarted = useCallback(async (sprintId: string) => {
    const sprint = await SprintRepository.getById(sprintId)
    if (!sprint) return

    const now = new Date()

    if (!sprint.initialTime || sprint.status !== 'InProgress') {
      await SprintRepository.update(sprintId, {
        initialTime: sprint.initialTime || now,
        status: 'InProgress',
        flag: 'Yellow',
        synced: false,
        updatedAt: now,
      })
    }
  }, [])

  const markSprintAsCompleted = useCallback(async (sprintId: string) => {
    const sprint = await SprintRepository.getById(sprintId)
    if (!sprint) return

    const now = new Date()

    if (!sprint.initialTime || sprint.status !== 'Completed') {
      await SprintRepository.update(sprintId, {
        finalTime: now,
        status: 'Completed',
        flag: 'Green',
        synced: false,
        updatedAt: now,
      })
    }
  }, [])

  async function createContextSprint(key: string, id: string) {
    const { create } = useSprintStore.getState()
    try {
      const steps = await StepRepository.getBySprintId(id)
      create(key, steps)
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível criar o contexto do sprint.')
    }
  }

  return {
    markSprintAsStarted,
    markSprintAsCompleted,
    createContextSprint,
  }
}
