export type Collaborator = {
  id: string
  name: string
  email: string
  codeMega: string
  department: string
  role: string
}
export type CollaboratorResponse = {
  collaborators: Collaborator[]
  count: number
}
