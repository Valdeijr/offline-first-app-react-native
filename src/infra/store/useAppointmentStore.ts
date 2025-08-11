import type { Appointment, AppointmentDuration } from '@/core/types/appointmentType'
import { create } from 'zustand'

type AppointmentStore = {
  appointment: Appointment | null
  appointmentDuration: AppointmentDuration | null

  setAppointmentDuration: (appointmentDuration: AppointmentDuration) => void
  setAppointment: (appointment: Appointment) => void
  clearAppointment: () => void
}

export const useAppointmentStore = create<AppointmentStore>(set => ({
  appointment: null,
  appointmentDuration: null,

  setAppointment: appointment => set({ appointment }),
  setAppointmentDuration: appointmentDuration => set({ appointmentDuration }),

  clearAppointment: () => set({ appointment: null, appointmentDuration: null }),
}))
