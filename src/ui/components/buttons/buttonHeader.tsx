import { color } from '@/ui/themes/colors'
import { fonts } from '@/ui/themes/fonts'
import { geometries } from '@/ui/themes/geometries'
import { StyleSheet, Text, TouchableOpacity, type TouchableOpacityProps } from 'react-native'

type ButtonHeaderProps = TouchableOpacityProps & {
  title: string
  active: boolean
}

export function ButtonHeader({ title, active, ...props }: ButtonHeaderProps) {
  return (
    <TouchableOpacity {...props} style={local.button}>
      <Text style={active ? local.activeTitle : local.title}>{title}</Text>
    </TouchableOpacity>
  )
}

const local = StyleSheet.create({
  button: {
    borderBottomWidth: 2,
    borderBottomColor: color.white,
    justifyContent: 'flex-end',
  },
  title: {
    fontFamily: fonts.style.bold,
    fontSize: fonts.size.compact,
    paddingVertical: geometries.spacing.small,
    color: color.white,
  },
  activeTitle: {
    fontFamily: fonts.style.bold,
    fontSize: fonts.size.large,
    paddingVertical: geometries.spacing.small,
    color: color.white,
  },
})
