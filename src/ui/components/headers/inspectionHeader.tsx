import { AppointmentController } from '@/features/appointment/hook/appointmentController'
import { fonts } from '@/ui/themes/Fonts'
import { geometries } from '@/ui/themes/Geometries'
import { color } from '@/ui/themes/colors'
import Bell from 'lucide-react-native/dist/esm/icons/bell'
import ChevronLeft from 'lucide-react-native/dist/esm/icons/chevron-left'
import { useState } from 'react'
import { StyleSheet, TouchableOpacity, View } from 'react-native'
import { ModalAppointmentFinal } from '../modal/modalAppointmentFinal'
import { BaseHeader } from './baseHeader'

type SprintHeaderProps = {
  children?: React.ReactNode
}

export function InspectionHeader({ children }: SprintHeaderProps) {
  const { finishAppointment } = AppointmentController()
  const [modalVisible, setModalVisible] = useState(false)
  const [backPress, setBackPress] = useState(false)

  const handleBackPress = async () => {
    await finishAppointment()
    setBackPress(true)
    setModalVisible(true)
  }

  return (
    <BaseHeader flexDirection="column">
      <View style={local.contentMenu}>
        <TouchableOpacity onPress={handleBackPress}>
          <ChevronLeft size={fonts.size.large} color={color.white} />
        </TouchableOpacity>
        <TouchableOpacity>
          <Bell size={fonts.size.large} color={color.white} />
        </TouchableOpacity>
      </View>
      <View style={local.contentChildren}>{children}</View>

      {backPress && <ModalAppointmentFinal visible={modalVisible} onClose={() => setModalVisible(false)} />}
    </BaseHeader>
  )
}

const local = StyleSheet.create({
  contentMenu: {
    flexDirection: 'row',
    alignSelf: 'flex-start',
    width: geometries.widths[80],
    justifyContent: 'space-between',
    marginTop: geometries.spacing.regular,
  },
  contentChildren: {
    flex: 1,
    alignItems: 'flex-start',
    justifyContent: 'center',
    width: geometries.widths[80],
  },
})
