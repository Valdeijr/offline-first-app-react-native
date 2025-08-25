import { fonts } from '@/ui/themes/Fonts'
import { geometries } from '@/ui/themes/Geometries'
import { color } from '@/ui/themes/colors'
import { type DimensionValue, StyleSheet, Text, TouchableOpacity, type TouchableOpacityProps } from 'react-native'

type ButtonGrayProps = TouchableOpacityProps & {
  title: string
  width?: DimensionValue
}
export function ButtonGray({ title, width, ...props }: ButtonGrayProps) {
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
    backgroundColor: color.gray.main,
    borderRadius: geometries.rounded.compact,
    borderWidth: 2,
    borderColor: color.green.main,
  },
  title: {
    fontFamily: fonts.style.regular,
    color: color.green.main,
    fontSize: fonts.size.compact,
    padding: geometries.spacing.small,
    textAlign: 'center',
  },
})
