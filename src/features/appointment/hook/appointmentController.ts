import type { Collaborator } from '@/core/types/collaboratorType'
import { AppointmentRepository } from '@/infra/database/repositories/AppointmentRepository'
import { useAppointmentStore } from '@/infra/store/useAppointmentStore'
import { useInspectionStore } from '@/infra/store/useInspectionStore'
import { useSprintStore } from '@/infra/store/useSprintStore'
import { v4 as uuid } from 'uuid'

export function AppointmentController() {
  const { setAppointmentDuration, clearAppointment, setAppointment, appointment } = useAppointmentStore()
  const { qrData } = useInspectionStore()
  const { current } = useSprintStore()

  function registerInitialAppointment(user: Collaborator) {
    const initial = new Date()
    setAppointment({
      id: uuid(),
      collaboratorId: user.id,
      initialTime: initial,
      updatedAt: new Date(),
      synced: false,
    })
    return initial
  }

  async function finishAppointment() {
    if (!appointment) {
      console.warn('Nenhum apontamento encontrado para finalizar')
      return
    }
    if (!qrData?.os || !current?.type) {
      console.warn('Dados insuficientes para finalizar o apontamento')
      return
    }

    const finalTime = new Date()
    const diffMs = finalTime.getTime() - appointment.initialTime.getTime()
    const totalSeconds = Math.floor(diffMs / 1000)

    if (totalSeconds <= 60) {
      console.warn('A duração do apontamento não pode ser zero ou negativa')
      clearAppointment()
      return
    }

    const updatedAppointment = {
      ...appointment,
      finalTime,
      os: qrData.os.toString(),
      sprint: current.type,
      createdAt: new Date(),
      updatedAt: finalTime,
      synced: false,
    }

    setAppointment(updatedAppointment)
    setAppointmentDuration({
      hours: Math.floor(totalSeconds / 3600),
      minutes: Math.floor((totalSeconds % 3600) / 60),
      seconds: totalSeconds % 60,
    })

    await AppointmentRepository.create(updatedAppointment)
  }

  return {
    registerInitialAppointment,
    finishAppointment,
  }
}
