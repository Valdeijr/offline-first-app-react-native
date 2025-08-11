import { type Pendency, getPendencyStatusLabel } from '@/core/types/pendencyType'
import { type Step, getStepStatusColor, getStepStatusLabel } from '@/core/types/stepType'
import { StepRepository } from '@/infra/database/repositories/StepRepository'
import { color } from '@/ui/themes/colors'
import { geometries } from '@/ui/themes/geometries'
import { useEffect, useState } from 'react'
import { StyleSheet, Text, TouchableOpacity, type TouchableOpacityProps, View } from 'react-native'

type PendencyCardProps = TouchableOpacityProps & {
  pendency: Pendency
}

export function PendencyCard({ pendency, ...props }: PendencyCardProps) {
  const [contextStep, setContextStep] = useState<Step | null>(null)
  useEffect(() => {
    const fetchStepData = async () => {
      const step = await StepRepository.getById(pendency.stepId)
      setContextStep(step)
    }
    fetchStepData()
  }, [])

  return (
    <TouchableOpacity {...props}>
      <View style={local.container}>
        <View style={[local.indicator, { backgroundColor: getStepStatusColor(contextStep?.status!) }]}>
          <Text style={local.stepCriteria}>{contextStep?.referenceId}</Text>
        </View>
        <View style={local.contentCard}>
          <View style={[local.contentText, { alignItems: 'flex-start' }]}>
            <Text style={local.text}>Status:</Text>
            <Text style={local.text}>Motivo:</Text>
            <Text style={local.text}>Descrição:</Text>
          </View>
          <View style={[local.contentText, { alignItems: 'flex-end', flex: 1 }]}>
            <Text style={local.text}>{getPendencyStatusLabel(pendency?.status)}</Text>
            <Text style={local.text}>{getStepStatusLabel(contextStep?.status!)}</Text>
            <Text style={local.text}>{pendency?.description}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  )
}

const local = StyleSheet.create({
  container: {
    marginTop: geometries.spacing.regular,
    flexDirection: 'row',
    width: geometries.widths[90],
    minHeight: geometries.heights[10],
    backgroundColor: color.gray.light,
    borderRadius: geometries.rounded.compact,
  },
  indicator: {
    width: geometries.widths[15],
    borderTopLeftRadius: geometries.rounded.compact,
    borderBottomLeftRadius: geometries.rounded.compact,
    justifyContent: 'center',
  },
  text: {
    color: color.white,
  },
  stepCriteria: {
    color: color.white,
    textAlign: 'center',
  },
  contentCard: {
    flex: 1,
    flexDirection: 'row',
  },
  contentText: {
    padding: geometries.spacing.compact,
  },
})
