import type { Appointment } from '@/core/types/appointmentType'
import type { Collaborator, CollaboratorResponse } from '@/core/types/collaboratorType'
import type { Column, ColumnResponse } from '@/core/types/columnType'
import type { Inspection } from '@/core/types/inspectionType'
import type { Pendency } from '@/core/types/pendencyType'
import type { Photo } from '@/core/types/photoType'
import type { Project, ProjectResponse } from '@/core/types/projectType'
import { routes } from '@/core/types/routesType'
import type { Sprint } from '@/core/types/sprintType'
import type { Step } from '@/core/types/stepType'
import ApiController from '@/infra/api/ApiController'
import { RealmAdapter } from '@/infra/api/adapter/RealmAdapter'
import { RestAdapter } from '@/infra/api/adapter/RestAdapter'

export function useAdapterTest() {
  const fetchApi = async () => {
    const restAdapter = new RestAdapter(ApiController)
    const collabsRest = (await restAdapter.read<CollaboratorResponse>(routes.collaborators)) as CollaboratorResponse
    const projectsRest = (await restAdapter.read<ProjectResponse>(routes.projects)) as ProjectResponse
    const ColumnsRest = (await restAdapter.read<ColumnResponse>(routes.columns)) as ColumnResponse
    console.log(collabsRest.collaborators)
    console.log(projectsRest.projects)
    console.log(ColumnsRest.columns)
  }

  const readLocal = async () => {
    const realmAdapter = new RealmAdapter(ApiController)
    const collabsLocal = (await realmAdapter.read<Collaborator>(routes.collaborators)) as Collaborator[]
    const projectsLocal = (await realmAdapter.read<Project>(routes.projects)) as Project[]
    const ColumnsLocal = (await realmAdapter.read<Column>(routes.columns)) as Column[]
    const InspectionsLocal = (await realmAdapter.read<Inspection>(routes.inspections)) as Inspection[]
    const SprintsLocal = (await realmAdapter.read<Sprint>(routes.sprints)) as Sprint[]
    const StepsLocal = (await realmAdapter.read<Step>(routes.steps)) as Step[]
    const PendencyLocal = (await realmAdapter.read<Pendency>(routes.pendencies)) as Pendency
    const AppointmentsLocal = (await realmAdapter.read<Appointment>(routes.appointment)) as Appointment
    const PhotosLocal = (await realmAdapter.read<Photo>(routes.photos)) as Photo[]

    console.log(collabsLocal)
    console.log(projectsLocal)
    console.log(ColumnsLocal)
    console.log(InspectionsLocal)
    console.log(SprintsLocal)
    console.log(StepsLocal)
    console.log(PendencyLocal)
  }

  return { readLocal, fetchApi }
}
