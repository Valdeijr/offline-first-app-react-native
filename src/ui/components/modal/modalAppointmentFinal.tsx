import { AppointmentCardFinal } from '@/features/appointment/components/appointmentCardFinal'
import { useAppointmentStore } from '@/infra/store/useAppointmentStore'
import { fonts } from '@/ui/themes/Fonts'
import { geometries } from '@/ui/themes/Geometries'
import { color } from '@/ui/themes/colors'
import { modal } from '@/ui/themes/modal'
import { router } from 'expo-router'
import Clock3 from 'lucide-react-native/dist/esm/icons/clock-3'
import { useEffect, useState } from 'react'
import { Modal, type ModalProps, StyleSheet, Text, View } from 'react-native'
import { ButtonGreen } from '../buttons/buttonGreen'

type modalAppointmentFinalProps = ModalProps & {
  onClose: () => void
}

export function ModalAppointmentFinal({ onClose, ...props }: modalAppointmentFinalProps) {
  const { appointment, appointmentDuration } = useAppointmentStore()
  const [warning, setWarning] = useState(true)

  useEffect(() => {
    if (!appointment || !appointmentDuration) {
      setWarning(false)
    }
  }, [])

  const handleConfirm = () => {
    router.replace('/pages/projectPages/projectQc')
  }

  return (
    <Modal {...props} transparent={true} animationType="fade">
      <View style={modal.container}>
        <View style={modal.content}>
          <Clock3 size={fonts.icon.middle} color={warning ? color.green.light : color.warning} />
          <Text style={modal.title}>{warning ? 'Apontamento finalizado' : 'Apontamento não finalizado'}</Text>
          <AppointmentCardFinal appointment={appointment!} duration={appointmentDuration!} />
          <Text> </Text>
          <ButtonGreen
            onPress={handleConfirm}
            title={warning ? 'Confirmar Apontamento' : 'Voltar'}
            width={geometries.widths[40]}
          />
        </View>
      </View>
    </Modal>
  )
}

const local = StyleSheet.create({
  fechar: {
    alignSelf: 'flex-end',
    fontSize: fonts.size.medium,
    color: color.white,
  },
})
