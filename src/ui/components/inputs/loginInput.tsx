import { geometries } from '@/ui/themes/Geometries'
import { color } from '@/ui/themes/colors'
import { StyleSheet, TextInput, type TextInputProps, View } from 'react-native'

type LoginInputProps = TextInputProps & {
  children: React.ReactNode
}

export function LoginInput({ children, ...props }: LoginInputProps) {
  return (
    <View style={local.container}>
      {children}
      <TextInput style={local.input} {...props} />
    </View>
  )
}

const local = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: color.gray.dark,
    borderRadius: geometries.rounded.compact,
    paddingHorizontal: geometries.spacing.compact,
    width: geometries.widths[80],
    height: geometries.spacing.large * 2,
    marginBottom: geometries.spacing.regular,
    backgroundColor: color.gray.light,
  },
  input: {
    flex: 1,
    color: color.white,
    paddingHorizontal: 10,
  },
})
