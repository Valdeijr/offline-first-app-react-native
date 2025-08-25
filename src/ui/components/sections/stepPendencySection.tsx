import type { Step, StepStatus } from '@/core/types/stepType'
import { useStepController } from '@/features/inspection/hooks/useStepController'
import { PendencyPickPhoto } from '@/features/take-photos/components/pendencyPickPhoto'
import { useInspectionStore } from '@/infra/store/useInspectionStore'
import { usePhotoStore } from '@/infra/store/usePhotoStore'
import { geometries } from '@/ui/themes/Geometries'
import { useEffect, useState } from 'react'
import { Alert, StyleSheet, View } from 'react-native'
import { ButtonCircleOption } from '../buttons/buttonCircleOption'
import { ButtonGreen } from '../buttons/buttonGreen'
import { StepInspectionHeader } from '../headers/stepInspectionHeader'
import { PendencyInput } from '../inputs/pendencyInput'

type StepReportProps = {
  currentStep: Step | undefined
}

export function StepPendencySection({ currentStep }: StepReportProps) {
  const { qrData } = useInspectionStore()
  const { markStepAsViewed, updateStepAndCreatePendency } = useStepController()
  const [selectedOption, setSelectedOption] = useState<StepStatus>('Started')
  const { photos } = usePhotoStore()

  const [description, setDescription] = useState('')
  const [manufacturerCode, setManufacturerCode] = useState('')
  const [tag, setTag] = useState('')

  useEffect(() => {
    if (currentStep) {
      markStepAsViewed(currentStep)
    }
  }, [currentStep])

  const handleSaveAndUpdate = () => {
    if (selectedOption !== 'Holding' && selectedOption !== 'NonConforming') return

    if (!description || !photos.length) {
      Alert.alert('Campos obrigatórios', 'É obrigatório preencher a descrição e adicionar fotos.')
      return
    }

    if (currentStep) {
      updateStepAndCreatePendency(currentStep.id, selectedOption, description, manufacturerCode, tag, photos)
    }
    setSelectedOption('Started')
    setDescription('')
    setManufacturerCode('')
    setTag('')
  }

  return (
    <View style={local.container}>
      <StepInspectionHeader data={qrData} />
      <View style={local.optionsContent}>
        <View style={local.radioGroup}>
          <ButtonCircleOption changeValue={setSelectedOption} value={selectedOption} option="Holding" name="Hold" />
        </View>
        <View style={local.radioGroup}>
          <ButtonCircleOption
            changeValue={setSelectedOption}
            value={selectedOption}
            option="NonConforming"
            name="Não Conforme"
          />
        </View>
      </View>
      <View style={local.optionsContent}>
        <View style={local.colunm}>
          <PendencyPickPhoto stepId={currentStep!.id} />
        </View>
        <View style={local.colunm}>
          <PendencyInput title="Código" width={'100%'} value={manufacturerCode} onChangeText={setManufacturerCode} />
          <PendencyInput title="TAG" width={'100%'} value={tag} onChangeText={setTag} />
        </View>
      </View>
      <View style={local.optionsContent}>
        <PendencyInput title="Descrição" width={'100%'} value={description} onChangeText={setDescription} />
      </View>
      <ButtonGreen title="Salvar" width={'60%'} onPress={handleSaveAndUpdate} />
    </View>
  )
}

const local = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    flexDirection: 'column',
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
  colunm: {
    flex: 1,
    padding: geometries.spacing.tiny,
    minHeight: geometries.heights[20],
  },
})
