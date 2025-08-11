// src/infrastructure/sync/SyncService.ts
import ApiController from '@/infra/api/ApiController'
import { RealmAdapter } from '@/infra/api/adapter/RealmAdapter'
import { RestAdapter } from '@/infra/api/adapter/RestAdapter'

import type { Appointment } from '@/core/types/appointmentType'
import type { Collaborator, CollaboratorResponse } from '@/core/types/collaboratorType'
import type { Column, ColumnResponse } from '@/core/types/columnType'
import type { Inspection, InspectionResponse } from '@/core/types/inspectionType'
import type { Pendency, PendencyResponse } from '@/core/types/pendencyType'
import type { Photo } from '@/core/types/photoType'
import type { Project, ProjectResponse } from '@/core/types/projectType'
import { routes } from '@/core/types/routesType'
import type { Sprint, SprintResponse } from '@/core/types/sprintType'
import type { Step, StepResponse } from '@/core/types/stepType'
import { FetchProcessor } from './fetchProcessor'
import { PhotoProcessor } from './photoProcessor'
import { PushProcessor } from './pushProcessor'

export class SyncService {
  private restAdapter = new RestAdapter(ApiController)
  private realmAdapter = new RealmAdapter(ApiController)

  private collaboratorFetchProcessor = new FetchProcessor<Collaborator>(this.realmAdapter, routes.collaborators)
  // Collaborators não são alterados no app. Não tem PushProcessor

  private projectFetchProcessor = new FetchProcessor<Project>(this.realmAdapter, routes.projects)
  private protectPushProcessor = new PushProcessor<Project>(this.restAdapter, this.realmAdapter, routes.projects)

  private columnFetchProcessor = new FetchProcessor<Column>(this.realmAdapter, routes.columns)
  private columnPushProcessor = new PushProcessor<Column>(this.restAdapter, this.realmAdapter, routes.columns)

  private inspectionFetchProcessor = new FetchProcessor<Inspection>(this.realmAdapter, routes.inspections)
  private inspectionPushProcessor = new PushProcessor<Inspection>(
    this.restAdapter,
    this.realmAdapter,
    routes.inspections
  )

  private sprintFetchProcessor = new FetchProcessor<Sprint>(this.realmAdapter, routes.sprints)
  private sprintPushProcessor = new PushProcessor<Sprint>(this.restAdapter, this.realmAdapter, routes.sprints)

  private stepFetchProcessor = new FetchProcessor<Step>(this.realmAdapter, routes.steps)
  private stepPushProcessor = new PushProcessor<Step>(this.restAdapter, this.realmAdapter, routes.steps)

  private appointmentPushProcessor = new PushProcessor<Appointment>(
    this.restAdapter,
    this.realmAdapter,
    routes.appointment
  )

  private pendencyFetchProcessor = new FetchProcessor<Pendency>(this.realmAdapter, routes.pendencies)
  private pendencyPushProcessor = new PushProcessor<Pendency>(this.restAdapter, this.realmAdapter, routes.pendencies)

  private photoPushProcessor = new PhotoProcessor<Photo>(this.restAdapter, this.realmAdapter, routes.photos)

  public async syncAll() {
    console.log('[SYNC] Iniciando service')
    await this.pull()
    await this.push()
    console.log('[SYNC] Service concluído!')
  }

  /** Fase 1: Baixa os dados da API e grava no Realm */
  public async pull() {
    try {
      console.log('[SYNC] Executando pull....')

      const remoteCollaborators = (await this.restAdapter.read<CollaboratorResponse>(
        routes.collaborators
      )) as CollaboratorResponse
      await this.collaboratorFetchProcessor.process(remoteCollaborators.collaborators)
      console.log('[SYNC] Collaborators.')

      const remoteProjects = (await this.restAdapter.read<ProjectResponse>(routes.projects)) as ProjectResponse
      await this.projectFetchProcessor.process(remoteProjects.projects)
      console.log('[SYNC] Projects.')

      const remoteColumns = (await this.restAdapter.read<ColumnResponse>(routes.columns)) as ColumnResponse
      await this.columnFetchProcessor.process(remoteColumns.columns)
      console.log('[SYNC] Columns.')

      const remoteInspentios = (await this.restAdapter.read<InspectionResponse>(
        routes.inspections
      )) as InspectionResponse
      await this.inspectionFetchProcessor.process(remoteInspentios.inspections)
      console.log('[SYNC] Inspections.')

      const remoteSprints = (await this.restAdapter.read<SprintResponse>(routes.sprints)) as SprintResponse
      await this.sprintFetchProcessor.process(remoteSprints.sprints)
      console.log('[SYNC] Sprints.')

      const remoteSteps = (await this.restAdapter.read<StepResponse>(routes.steps)) as StepResponse
      await this.stepFetchProcessor.process(remoteSteps.steps)
      console.log('[SYNC] Steps')

      const remotePendencies = (await this.restAdapter.read<PendencyResponse>(routes.pendencies)) as PendencyResponse
      await this.pendencyFetchProcessor.process(remotePendencies.pendencies)
      console.log('[SYNC] Pendencies')

      console.log('[SYNC] Pull concluído.')
    } catch (err) {
      console.warn('[SYNC] Erro na fase de pull:', err)
    }
  }

  /** Fase 2: Envia dados locais ainda não sincronizados para a API */
  public async push() {
    try {
      console.log('[SYNC] Executando Push...')

      const results = {
        projects: await this.protectPushProcessor.process(),
        columns: await this.columnPushProcessor.process(),
        inspections: await this.inspectionPushProcessor.process(),
        sprint: await this.sprintPushProcessor.process(),
        steps: await this.stepPushProcessor.process(),
        appointment: await this.appointmentPushProcessor.process(),
        pendencies: await this.pendencyPushProcessor.process(),
        photos: await this.photoPushProcessor.process(),
      }

      console.log('[SYNC] Push concluído.', results)
    } catch (err) {
      console.warn('[SYNC] Erro na fase de push:', err)
    }
  }
}
