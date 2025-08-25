import { fonts } from '@/ui/themes/Fonts'
import { geometries } from '@/ui/themes/Geometries'
import { color } from '@/ui/themes/colors'
import { modal } from '@/ui/themes/modal'
import CircleAlert from 'lucide-react-native/dist/esm/icons/circle-alert'
import { Modal, type ModalProps, StyleSheet, Text, View } from 'react-native'
import { ButtonGreen } from '../buttons/buttonGreen'

type ModalCriterionProps = ModalProps & {
  onClose: () => void
}

export function ModalCriterion({ onClose, ...props }: ModalCriterionProps) {
  return (
    <Modal {...props} transparent={true} animationType="fade">
      <View style={modal.container}>
        <View style={modal.content}>
          <Text style={local.fechar} onPress={onClose}>
            X
          </Text>
          <CircleAlert size={fonts.icon.middle} color={color.warning} />
          <Text style={modal.title}>Você chegou ao final dos critérios, mas ainda há pendências para finalizar</Text>
          <ButtonGreen title="Ir para pendências" width={geometries.widths[50]} />
        </View>
      </View>
    </Modal>
  )
}

//Adicionar o onPress com o caminho das pendências

const local = StyleSheet.create({
  fechar: {
    alignSelf: 'flex-end',
    fontSize: fonts.size.compact,
    color: color.white,
  },
})
