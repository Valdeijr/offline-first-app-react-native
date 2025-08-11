import { BaseHeader } from '@/ui/components/headers/baseHeader'
import { color } from '@/ui/themes/colors'
import { fonts } from '@/ui/themes/fonts'
import { geometries } from '@/ui/themes/geometries'
import { router } from 'expo-router'
import ChevronLeft from 'lucide-react-native/dist/esm/icons/chevron-left'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'

export type NotificationHeaderProps = {
  children: React.ReactNode
}

export default function NotificationHeader({ children }: NotificationHeaderProps) {
  return (
    <View>
      <BaseHeader flexDirection="column">
        <View style={local.contentMenu}>
          <TouchableOpacity onPress={() => router.push('/pages/userPages/lobby')}>
            <ChevronLeft size={fonts.size.large} color={color.white} />
          </TouchableOpacity>
        </View>
        <View style={local.contentChildren}>{children}</View>
      </BaseHeader>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Text style={local.subtitle}>Recentes</Text>
      </View>
    </View>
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
  subtitle: {
    marginTop: geometries.spacing.compact,
    marginRight: geometries.spacing.immense,
    color: color.white,
    alignSelf: 'center',
    fontFamily: fonts.style.bold,
    fontSize: fonts.size.regular,
    paddingVertical: geometries.spacing.small,
    marginHorizontal: geometries.spacing.large,
  },
})
