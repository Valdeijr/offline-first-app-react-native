import { color } from '@/ui/themes/colors'
import { fonts } from '@/ui/themes/fonts'
import { geometries } from '@/ui/themes/geometries'
import { router } from 'expo-router'
import Bell from 'lucide-react-native/dist/esm/icons/bell'
import ChevronLeft from 'lucide-react-native/dist/esm/icons/chevron-left'
import { StyleSheet, TouchableOpacity, View } from 'react-native'
import { BaseHeader } from './baseHeader'

type SprintHeaderProps = {
  children?: React.ReactNode
}

export function SprintHeader({ children }: SprintHeaderProps) {
  const handleNotification = async () => {
    router.push('/pages/userPages/notificationScreen')
  }

  return (
    <BaseHeader flexDirection="column">
      <View style={local.contentMenu}>
        <TouchableOpacity onPress={() => router.push('/pages/userPages/lobby')}>
          <ChevronLeft size={fonts.size.large} color={color.white} />
        </TouchableOpacity>
        <TouchableOpacity onPress={handleNotification}>
          <Bell size={fonts.size.large} color={color.white} />
        </TouchableOpacity>
      </View>
      <View style={local.contentChildren}>{children}</View>
    </BaseHeader>
  )
}

const local = StyleSheet.create({
  contentMenu: {
    flexDirection: 'row',
    alignSelf: 'flex-start',
    width: geometries.widths[80],
    justifyContent: 'space-between',
    marginTop: geometries.spacing.regular,
  },
  contentChildren: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    width: geometries.widths[80],
  },
})
