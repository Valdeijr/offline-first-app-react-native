import type { Step, StepStatus } from '@/core/types/stepType'
import { useStepController } from '@/features/inspection/hooks/useStepController'
import { useInspectionStore } from '@/infra/store/useInspectionStore'
import { geometries } from '@/ui/themes/geometries'
import { useEffect, useState } from 'react'
import { StyleSheet, View } from 'react-native'
import { ButtonCircleOption } from '../buttons/buttonCircleOption'
import { ButtonGreen } from '../buttons/buttonGreen'
import { StepInspectionHeader } from '../headers/stepInspectionHeader'

type StepReportProps = {
  currentStep: Step | undefined
}

export function StepReportSection({ currentStep }: StepReportProps) {
  const { qrData } = useInspectionStore()
  const { updateStepReportStatus, markStepAsViewed } = useStepController()
  const [selectedOption, setSelectedOption] = useState<StepStatus>('Started')

  useEffect(() => {
    if (currentStep) {
      markStepAsViewed(currentStep)
    }
  }, [currentStep])

  const handleSaveAndUpdate = () => {
    if (selectedOption !== 'Conformed' && selectedOption !== 'NotApplied') return
    if (currentStep) {
      console.log('atualiando', currentStep.id, 'e passando ', selectedOption)
      updateStepReportStatus(currentStep.id, selectedOption)
    }
    setSelectedOption('Started')
  }

  return (
    <View style={local.container}>
      <StepInspectionHeader data={qrData} />
      <View style={local.optionsContent}>
        <View style={local.radioGroup}>
          <ButtonCircleOption
            changeValue={setSelectedOption}
            value={selectedOption}
            option="Conformed"
            name="Conforme"
          />
        </View>
        <View style={local.radioGroup}>
          <ButtonCircleOption
            changeValue={setSelectedOption}
            value={selectedOption}
            option="NotApplied"
            name="Não Aplicável"
          />
        </View>
      </View>
      <ButtonGreen title="Salvar" width={'60%'} onPress={handleSaveAndUpdate} />
    </View>
  )
}

const local = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    padding: geometries.spacing.regular,
  },
  optionsContent: {
    width: '100%',
    flexDirection: 'row',
    padding: geometries.spacing.tiny,
  },
  radioGroup: {
    width: '50%',
    flexDirection: 'column',
    justifyContent: 'space-between',
    marginBottom: geometries.spacing.medium,
  },
})
