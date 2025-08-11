import { SprintHeader } from '@/ui/components/headers/sprintHeader'
import { SprintInspection } from '@/ui/components/sections/sprintInspection'
import { SprintPendencySection } from '@/ui/components/sections/sprintPendencySection'

import { color } from '@/ui/themes/colors'
import { fonts } from '@/ui/themes/fonts'
import { geometries } from '@/ui/themes/geometries'
import { useState } from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'

export default function ProjectScreen() {
  const [activeSection, setActiveSection] = useState<'inspection' | 'pendency'>('inspection')
  // const [modalVisible, setModalVisible] = useState(false)
  // const { cameFromInspection, setCameFromInspection } = useStateStore()

  // useFocusEffect(() => {
  //   if (cameFromInspection) {
  //     setModalVisible(true)
  //     setCameFromInspection(false) // reset pra não abrir sempre
  //   }
  // })

  const renderSection = () => {
    if (activeSection === 'inspection') return <SprintInspection />
    if (activeSection === 'pendency') return <SprintPendencySection currentStep={undefined} />
    return null
  }

  return (
    <View style={local.container}>
      <SprintHeader>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <TouchableOpacity onPress={() => setActiveSection('inspection')}>
            <Text style={[local.textBase, activeSection === 'inspection' ? local.textActive : local.textInactive]}>
              Inspeção
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setActiveSection('pendency')}>
            <Text style={[local.textBase, activeSection === 'pendency' ? local.textActive : local.textInactive]}>
              Pendências
            </Text>
          </TouchableOpacity>
        </View>
      </SprintHeader>

      <View style={local.container}>{renderSection()}</View>
      {/* 
      <ModalAppointmentFinal visible={modalVisible} onClose={() => setModalVisible(false)} /> */}
    </View>
  )
}

const local = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.background,
  },
  textBase: {
    fontSize: fonts.size.regular,
    fontFamily: fonts.style.bold,
    paddingVertical: geometries.spacing.regular,
    paddingHorizontal: geometries.spacing.small,
  },
  textActive: {
    color: color.white,
    borderBottomWidth: 4,
    borderBottomColor: color.white,
  },
  textInactive: {
    fontSize: fonts.size.small,
    color: color.white,
  },
})
