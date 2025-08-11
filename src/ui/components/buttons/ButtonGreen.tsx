import { color } from '@/ui/themes/colors'
import { fonts } from '@/ui/themes/fonts'
import { geometries } from '@/ui/themes/geometries'
import { type DimensionValue, StyleSheet, Text, TouchableOpacity, type TouchableOpacityProps } from 'react-native'

type ButtonGreenProps = TouchableOpacityProps & {
  title: string
  width?: DimensionValue
}

export function ButtonGreen({ title, width, ...props }: ButtonGreenProps) {
  return (
    <TouchableOpacity {...props} style={[local.button, { width }]}>
      <Text style={local.title}>{title}</Text>
    </TouchableOpacity>
  )
}
const local = StyleSheet.create({
  button: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: color.green.main,
    borderRadius: geometries.rounded.compact,
  },
  title: {
    fontFamily: fonts.style.regular,
    color: color.white,
    fontSize: fonts.size.compact,
    padding: geometries.spacing.compact,
    textAlign: 'center',
  },
})
