import { color } from '@/ui/themes/colors'
import { fonts } from '@/ui/themes/fonts'
import { geometries } from '@/ui/themes/geometries'
import { modal } from '@/ui/themes/modal'
import { router } from 'expo-router'
import BadgeCheck from 'lucide-react-native/dist/esm/icons/badge-check'
import { Modal, type ModalProps, Text, View } from 'react-native'
import { ButtonGreen } from '../buttons/buttonGreen'

type modalSprintFinishedProps = ModalProps & {
  onClose: () => void
}

export function ModalSprintFinished({ onClose, ...props }: modalSprintFinishedProps) {
  const handleConfirm = () => {
    router.replace('/pages/projectPages/projectQc')
  }

  return (
    <Modal {...props} transparent={true} animationType="fade">
      <View style={modal.container}>
        <View style={modal.content}>
          <BadgeCheck size={fonts.icon.middle} color={color.green.light} />
          <Text style={modal.title}>Sprint finalizada</Text>
          <Text> </Text>
          <ButtonGreen onPress={handleConfirm} title="Fechar" width={geometries.widths[40]} />
        </View>
      </View>
    </Modal>
  )
}
