export type Appointment = {
  id: string
  collaboratorId: string
  os?: string
  sprint?: string
  initialTime: Date
  finalTime?: Date

  createdAt?: Date
  updatedAt: Date
  synced: boolean
}

export type AppointmentDuration = {
  hours: number
  minutes: number
  seconds: number
}
