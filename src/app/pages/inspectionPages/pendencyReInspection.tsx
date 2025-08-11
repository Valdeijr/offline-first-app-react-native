import { AppointmentCard } from '@/features/appointment/components/appointmentCard'
import { StepDescription } from '@/features/inspection/components/StepDescriptionCard'
import { useSprintController } from '@/features/inspection/hooks/useSprintController'
import { useStepController } from '@/features/inspection/hooks/useStepController'
import { InspectionHeader } from '@/ui/components/headers/inspectionHeader'
import { ModalSprintFinished } from '@/ui/components/modal/modalSprintFinished'
import { color } from '@/ui/themes/colors'
import { fonts } from '@/ui/themes/fonts'
import { geometries } from '@/ui/themes/geometries'
import { useLocalSearchParams } from 'expo-router'
import { useEffect, useState } from 'react'
import { StyleSheet, Text, View } from 'react-native'

export default function PendencyReInspectionScreen() {
  const { sprint, sprintId, key } = useLocalSearchParams()
  const { getNextStep } = useStepController()
  const currentStep = getNextStep()
  const { markSprintAsStarted, createContextSprint } = useSprintController()
  const [modalVisible, setModalVisible] = useState(false)

  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    const initializeSprint = async () => {
      await createContextSprint(key as string, sprintId as string)
      markSprintAsStarted(sprintId as string)
      setLoading(false)
    }
    initializeSprint()
  }, [])

  useEffect(() => {
    if (loading) return
    if (!currentStep) {
      setModalVisible(true)
    }
  }, [currentStep, loading])

  return (
    <View style={local.container}>
      <InspectionHeader>
        <Text style={local.title}>{sprint}</Text>
      </InspectionHeader>
      <AppointmentCard />
      {!loading && <StepDescription currentStep={currentStep} />}
      <View>
        <ModalSprintFinished visible={modalVisible} onClose={() => setModalVisible(false)} />
      </View>
    </View>
  )
}

const local = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.background,
  },
  content: {
    padding: 20,
    backgroundColor: color.background,
  },
  title: {
    fontFamily: fonts.style.bold,
    fontSize: fonts.size.medium,
    paddingVertical: geometries.spacing.small,
    color: color.white,
  },
})
