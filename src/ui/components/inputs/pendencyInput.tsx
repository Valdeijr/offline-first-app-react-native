import { color } from '@/ui/themes/colors'
import { geometries } from '@/ui/themes/geometries'
import { type DimensionValue, StyleSheet, Text, TextInput, type TextInputProps, View } from 'react-native'

type PendencyInputProps = TextInputProps & {
  title: string
  width?: DimensionValue
}

export function PendencyInput({ title, width, ...props }: PendencyInputProps) {
  return (
    <View style={local.container}>
      <Text style={local.title}>{title}</Text>
      <TextInput style={[local.input, { width }]} {...props} />
    </View>
  )
}

const local = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    minHeight: geometries.heights[5],
    marginBottom: geometries.spacing.regular,
  },
  title: {
    color: color.white,
    alignSelf: 'flex-start',
  },
  input: {
    borderWidth: 1,
    color: color.white,
    alignSelf: 'flex-start',
    borderColor: color.white,
    minWidth: geometries.widths[30],
    padding: geometries.spacing.small,
    borderRadius: geometries.rounded.compact,
  },
})
