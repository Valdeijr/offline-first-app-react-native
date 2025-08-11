import type { ColumnFlag } from '@/core/types/columnType'
import { DEFAULT_SPRINT_KEYS, type SprintCards, type SprintKey, nameMap } from '@/core/types/sprintType'
import { ColumnRepository } from '@/infra/database/repositories/ColumnRepository'
import { InspectionRepository } from '@/infra/database/repositories/InspectionRepository'
import { ProjectRepository } from '@/infra/database/repositories/ProjectRepository'
import { SprintRepository } from '@/infra/database/repositories/SprintRepository'
import { useInspectionStore } from '@/infra/store/useInspectionStore'
import { v4 as uuid } from 'uuid'

export function usePcpUser() {
  async function getPcpContext() {
    const { qrData, setProjectId, setColumnId, setInspectionId } = useInspectionStore.getState()
    if (!qrData) return
    const dvt = qrData.projectNumber.match(/^(DVT\d{6,})/)?.[1] || ''
    let inspectionId = ''
    const project = await ProjectRepository.getByDvt(dvt)
    if (!project) return
    const column = await ColumnRepository.getByOs(qrData.os)
    if (!column) return

    const inspectionExists = await InspectionRepository.getByColumnId(column.id)
    console.log('Inspection exists: ', inspectionExists)

    if (!inspectionExists) {
      inspectionId = uuid()
      console.log('Inspeção criada sob id:', inspectionId)
      await InspectionRepository.create({
        status: 'Created',
        id: inspectionId,
        photo: [],
        columnId: column.id,
        createdAt: new Date(),
        updatedAt: new Date(),
        synced: false,
      })
    } else {
      inspectionId = inspectionExists.id
    }

    setProjectId(project.id)
    setColumnId(column.id)
    setInspectionId(inspectionId)
  }

  async function mutationPcpContextSprint(): Promise<SprintCards[]> {
    const { inspectionId } = useInspectionStore.getState()

    if (!inspectionId) return []

    const sprints = await SprintRepository.getByInspectonId(inspectionId)

    return DEFAULT_SPRINT_KEYS.map((key: SprintKey) => {
      const sprint = sprints.find(s => s.name.toLowerCase() === nameMap[key].toLowerCase())

      if (!sprint) {
        return {
          id: '',
          key,
          name: nameMap[key],
          isCreated: false,
          flag: 'Empty',
        }
      }

      return {
        id: sprint.id,
        key,
        name: sprint.name,
        isCreated: true,
        flag: sprint.flag,
        createdAt: sprint.createdAt,
      }
    })
  }

  async function mutationPcpStatusColumn(columnId: string, flag: ColumnFlag): Promise<void> {
    await ColumnRepository.update(columnId, {
      flag: flag,
      updatedAt: new Date(),
      synced: false,
    })
  }

  return { getPcpContext, mutationPcpContextSprint, mutationPcpStatusColumn }
}
