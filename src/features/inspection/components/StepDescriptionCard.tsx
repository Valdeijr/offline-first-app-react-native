import { type Step, getStepStatusColor } from '@/core/types/stepType'
import { StepPendencySection } from '@/ui/components/sections/stepPendencySection'
import { StepReportSection } from '@/ui/components/sections/stepReportSection'
import { color } from '@/ui/themes/colors'
import { fonts } from '@/ui/themes/fonts'
import { geometries } from '@/ui/themes/geometries'
import { useState } from 'react'
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'

type StepDescriptionProps = {
  currentStep: Step | undefined
}

export function StepDescription({ currentStep }: StepDescriptionProps) {
  const [activeSection, setActiveSectoin] = useState<'status' | 'pendency'>('status')

  const renderSection = () => {
    if (activeSection === 'status') return <StepReportSection currentStep={currentStep} />
    if (activeSection === 'pendency') return <StepPendencySection currentStep={currentStep} />
  }

  console.log(currentStep)

  const backgroundColor = getStepStatusColor(currentStep?.status ?? 'Started')

  return (
    <View style={local.container}>
      <ScrollView contentContainerStyle={local.dotsContainer} showsVerticalScrollIndicator={false}>
        <View style={local.description}>
          <View style={[local.indicator, { backgroundColor }]}>
            <Text>{currentStep?.referenceId}</Text>
          </View>
          <Text style={local.text}>{currentStep?.description}</Text>
        </View>
        <View style={local.options}>
          <TouchableOpacity
            style={[local.button, activeSection === 'status' && { backgroundColor: color.gray.main }]}
            onPress={() => setActiveSectoin('status')}
          >
            <Text style={local.text}>Relatório</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[local.button, activeSection === 'pendency' && { backgroundColor: color.gray.main }]}
            onPress={() => setActiveSectoin('pendency')}
          >
            <Text style={local.text}>+ Pendência</Text>
          </TouchableOpacity>
        </View>
        <View style={local.section}>{renderSection()}</View>
      </ScrollView>
    </View>
  )
}

const local = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: geometries.spacing.small,
  },
  description: {
    flexDirection: 'row',
    width: geometries.widths[90],
    minHeight: geometries.heights[10],
    backgroundColor: color.gray.light,
    borderRadius: geometries.rounded.compact,
  },
  indicator: {
    height: '100%',
    alignItems: 'center',
    alignSelf: 'flex-start',
    justifyContent: 'center',
    width: geometries.widths[10],
    minHeight: geometries.heights[10],
    borderTopLeftRadius: geometries.rounded.compact,
    borderBottomLeftRadius: geometries.rounded.compact,
  },
  options: {
    flexDirection: 'row',
    width: geometries.widths[90],
    gap: geometries.spacing.small,
    justifyContent: 'space-between',
    minHeight: geometries.heights[5],
    backgroundColor: color.gray.light,
    borderRadius: geometries.rounded.compact,
    paddingHorizontal: geometries.spacing.small,
  },
  button: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: color.gray.light,
    borderRadius: geometries.rounded.small,
    marginVertical: geometries.spacing.tiny,
  },
  text: {
    flex: 1,
    color: color.white,
    fontSize: fonts.size.small,
    fontFamily: fonts.style.regular,
    padding: geometries.spacing.small,
  },
  section: {
    flex: 1,
    flexDirection: 'row',
    width: geometries.widths[90],
    minHeight: geometries.heights[10],
    backgroundColor: color.gray.light,
    paddingBottom: geometries.spacing.small,
    borderRadius: geometries.rounded.compact,
  },
  dotsContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: geometries.spacing.small,
  },
})
