import { AppointmentCardFinal } from '@/features/appointment/components/appointmentCardFinal'
import { color } from '@/ui/themes/colors'
import { fonts } from '@/ui/themes/fonts'
import { modal } from '@/ui/themes/modal'
import Clock3 from 'lucide-react-native/dist/esm/icons/clock-3'
import Mail from 'lucide-react-native/dist/esm/icons/mail'
import { Modal, type ModalProps, StyleSheet, Text, View } from 'react-native'
import Separator from '../common/separator'

type modalPendencyGestorProps = ModalProps & {
  onClose: () => void
}

export function modalPendencyGestor({ onClose, ...props }: modalPendencyGestorProps) {
  return (
    <Modal {...props} transparent={true} animationType="fade">
      <View style={modal.container}>
        <View style={modal.content}>
          <Text style={local.fechar} onPress={onClose}>
            X
          </Text>
          <Mail size={fonts.icon.middle} color={color.green.light} />
          <Text style={modal.title}>Pendência enviada para o gestor</Text>
          <Separator />
          <Clock3 size={fonts.icon.middle} color={color.green.light} />
          <Text style={modal.title}>Apontamento finalizado</Text>
          <AppointmentCardFinal />
        </View>
      </View>
    </Modal>
  )
}

const local = StyleSheet.create({
  fechar: {
    alignSelf: 'flex-end',
    fontSize: fonts.size.compact,
    color: color.white,
  },
})
