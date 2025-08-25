import { useSyncStore } from '@/infra/store/useSyncStore'
import { fonts } from '@/ui/themes/Fonts'
import { geometries } from '@/ui/themes/Geometries'
import { color } from '@/ui/themes/colors'
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native'

export function Loader() {
  const { syncing } = useSyncStore()

  if (!syncing) return

  return (
    <View style={local.indicator}>
      <ActivityIndicator size={fonts.size.immense} color={color.green.main} />
      <Text style={local.textIndicator}>Sincronização em andamento</Text>
    </View>
  )
}

const local = StyleSheet.create({
  indicator: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: color.background,
  },
  textIndicator: {
    fontSize: fonts.size.small,
    color: color.white,
    marginLeft: geometries.spacing.regular,
  },
})
