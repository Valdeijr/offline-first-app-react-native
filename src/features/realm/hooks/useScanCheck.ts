// src/features/inspection/services/scanCheck.ts
import type { QRCodeData } from '@/core/types/qrCodeType'
import { CollaboratorRepository } from '@/infra/database/repositories/CollaboratorRepository'
import { ColumnRepository } from '@/infra/database/repositories/ColumnRepository'
import { ProjectRepository } from '@/infra/database/repositories/ProjectRepository'
import { Alert } from 'react-native'
import { v4 as uuid } from 'uuid'

export async function useScanCheck(
  parsed: QRCodeData,
  setProjectId: (id: string) => void,
  setColumnId: (id: string) => void
) {
  let dvt = null
  try {
    dvt = parsed.projectNumber.match(/^(DVT\d{6,})/)?.[1] || ''
    if (!dvt) return
  } catch (error) {
    Alert.alert('Scan Check', 'Formato inválido ou dados ausentes.')
    return
  }
  let manager = null
  try {
    manager = await CollaboratorRepository.getByCode(parsed.managerId.toString())
    if (!manager) return
  } catch (error) {
    Alert.alert('Scan Check', 'Gerente não encontrado.')
    return
  }

  // Project verification and creation
  let projectId = ''
  let projectExists = null

  try {
    projectExists = await ProjectRepository.getByDvt(dvt)
  } catch (error) {
    Alert.alert('Scan Check', 'Erro ao verificar projeto.')
    return
  }

  if (!projectExists) {
    projectId = uuid()
    await ProjectRepository.create({
      id: projectId,
      dvtNumber: dvt,
      client: parsed.clientName,
      totalPanels: parsed.totalPanels.toString(),
      projectManagerId: manager.id,
      status: 'InProgress',
      createdAt: new Date(),
      updatedAt: new Date(),
      synced: false,
    })
  } else {
    projectId = projectExists.id
  }
  setProjectId(projectId)

  // Column verification and creation
  let columnId = ''
  let columnExists = null
  try {
    columnExists = await ColumnRepository.getByOs(parsed.os)
  } catch (error) {
    Alert.alert('Scan Check', 'Erro ao verificar coluna.')
    return
  }

  if (!columnExists) {
    columnId = uuid()
    await ColumnRepository.create({
      id: columnId,
      projectId: projectId,
      dvtFull: parsed.projectNumber,
      os: parsed.os.toString(),
      norm: parsed.norm,
      panelType: parsed.panelType,
      areaName: parsed.areaNumber,
      status: 'Created',
      panelDescription: parsed.productDescription,
      flag: 'Blocked',
      createdAt: new Date(),
      updatedAt: new Date(),
      synced: false,
    })
  } else {
    columnId = columnExists.id
  }
  setColumnId(columnId)
}
