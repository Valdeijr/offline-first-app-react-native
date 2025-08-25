import { useUserStore } from '@/infra/store/useUserStore'
import { fonts } from '@/ui/themes/Fonts'
import { geometries } from '@/ui/themes/Geometries'
import { color } from '@/ui/themes/colors'
import { useFocusEffect } from 'expo-router'
import CirclePause from 'lucide-react-native/dist/esm/icons/circle-pause'

import { useCallback, useState } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { AppointmentController } from '../hook/appointmentController'

export function AppointmentCard() {
  const { user } = useUserStore()
  const [initialTime, setInitialTime] = useState<Date | null>(null)
  const { registerInitialAppointment } = AppointmentController()

  useFocusEffect(
    useCallback(() => {
      if (!user) {
        console.warn('Usuário não encontrado para iniciar o apontamento')
        return
      }
      const initial = registerInitialAppointment(user)
      setInitialTime(initial)
    }, [])
  )

  return (
    <View style={local.container}>
      <View style={local.content}>
        <CirclePause size={fonts.size.large} color={color.white} />

        <Text style={local.title}>Apontamento</Text>
      </View>
      <View style={[local.content, { justifyContent: 'space-between', borderColor: color.green.main }]}>
        <Text style={local.text}>Colaborador: {user?.name ?? 'Carregando...'}</Text>
        <Text style={local.text}>
          Inicio:{' '}
          {initialTime
            ? `${initialTime.getHours()}h ${initialTime.getMinutes()}m ${initialTime.getSeconds()}s`
            : 'Carregando...'}
        </Text>
      </View>
    </View>
  )
}

const local = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: geometries.spacing.tiny,
    minHeight: geometries.heights[15],
  },
  content: {
    borderWidth: 2,
    alignItems: 'center',
    flexDirection: 'row',
    width: geometries.widths[90],
    gap: geometries.spacing.small,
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
