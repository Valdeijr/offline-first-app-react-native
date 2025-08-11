import { useSyncStore } from '@/infra/store/useSyncStore'
import { color } from '@/ui/themes/colors'
import { fonts } from '@/ui/themes/fonts'
import { geometries } from '@/ui/themes/geometries'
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
