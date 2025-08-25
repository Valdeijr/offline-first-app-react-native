import { geometries } from '@/ui/themes/Geometries'
import { color } from '@/ui/themes/colors'
import { StyleSheet, View } from 'react-native'

export type BaseHeaderProps = {
  children: React.ReactNode
  flexDirection: 'row' | 'column'
}

export function BaseHeader({ children, flexDirection }: BaseHeaderProps) {
  return <View style={[local.container, { flexDirection }]}>{children}</View>
}

const local = StyleSheet.create({
  container: {
    top: 0,
    height: geometries.heights[15],
    width: geometries.widths[100],
    paddingHorizontal: geometries.spacing.immense,
    position: 'fixed',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: color.green.main,
    borderBottomLeftRadius: geometries.rounded.medium,
    borderBottomRightRadius: geometries.rounded.medium,
  },
})
