import type { StepStatus } from '@/core/types/inspectionTypes'
import { fonts } from '@/ui/themes/Fonts'
import { geometries } from '@/ui/themes/Geometries'
import { color } from '@/ui/themes/colors'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'

type CircleButtonProps = {
  name: string
  option: StepStatus
  value: StepStatus
  changeValue: (status: StepStatus) => void
}

export function ButtonCircleOption({ name, option, value, changeValue }: CircleButtonProps) {
  return (
    <View style={local.radioOption}>
      <TouchableOpacity style={local.radioButton} onPress={() => changeValue(option)}>
        <View style={[local.radioCircle, value === option && local.radioCircleSelected]} />
      </TouchableOpacity>
      <Text style={local.text}>{name}</Text>
    </View>
  )
}

const local = StyleSheet.create({
  text: {
    color: color.white,
    fontSize: fonts.size.small,
    fontFamily: fonts.style.regular,
    padding: geometries.spacing.small,
  },
  radioOption: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  radioButton: {
    marginRight: geometries.spacing.tiny,
  },
  radioCircle: {
    width: 25,
    height: 25,
    borderWidth: 2,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: color.white,
  },
  radioCircleSelected: {
    backgroundColor: color.green.main,
  },
})
