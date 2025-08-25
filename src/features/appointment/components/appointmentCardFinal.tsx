import type { Appointment, AppointmentDuration } from '@/core/types/appointmentType'
import { useUserStore } from '@/infra/store/useUserStore'
import { fonts } from '@/ui/themes/Fonts'
import { geometries } from '@/ui/themes/Geometries'
import { color } from '@/ui/themes/colors'
import { StyleSheet, Text, View } from 'react-native'

export interface AppointmentCardFinalProps {
  appointment?: Appointment
  duration?: AppointmentDuration
}

function formatDateTime(date: Date) {
  const pad = (n: number) => n.toString().padStart(2, '0')
  return `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()} às ${pad(date.getHours())}:${pad(date.getMinutes())}`
}

export function AppointmentCardFinal({ appointment, duration }: AppointmentCardFinalProps) {
  const collaboratorName = useUserStore(state => state.user?.name ?? 'Desconhecido')

  if (!appointment || !duration) {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>Apontamento mínimo de 1 minuto.</Text>
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <View style={[styles.content, { borderColor: color.green.main }]}>
        <Text style={styles.text}>Colaborador: {collaboratorName}</Text>
        <Text style={styles.text}>
          Início: {appointment.initialTime ? formatDateTime(appointment.initialTime) : 'Carregando...'}
        </Text>
        <Text style={styles.text}>
          Término: {appointment.finalTime ? formatDateTime(appointment.finalTime) : 'Carregando...'}
        </Text>
        <Text style={styles.text}>
          Duração Apontamento:{' '}
          {duration ? `${duration.hours}h ${duration.minutes}m ${duration.seconds}s` : 'Calculando...'}
        </Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: geometries.spacing.tiny,
    minHeight: geometries.heights[15],
  },
  content: {
    borderWidth: 2,
    alignItems: 'center',
    flexDirection: 'column',
    width: geometries.widths[50],
    gap: geometries.spacing.tiny,
    borderColor: color.transparent,
    padding: geometries.spacing.tiny,
    borderRadius: geometries.rounded.compact,
  },
  title: {
    color: color.white,
    fontFamily: fonts.style.bold,
    fontSize: fonts.size.compact,
    paddingVertical: geometries.spacing.small,
  },
  text: {
    color: color.white,
    fontFamily: fonts.style.regular,
    fontSize: fonts.size.regular / 2,
    paddingVertical: geometries.spacing.small,
  },
})
