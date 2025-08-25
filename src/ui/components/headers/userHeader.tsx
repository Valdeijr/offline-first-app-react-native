import { fonts } from '@/ui/themes/Fonts'
import { geometries } from '@/ui/themes/Geometries'
import { color } from '@/ui/themes/colors'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { BaseHeader } from './baseHeader'

import { router } from 'expo-router'
import Bell from 'lucide-react-native/dist/esm/icons/bell'
import LogOut from 'lucide-react-native/dist/esm/icons/log-out'

type UserHeaderProps = {
  name: string
  onPress: () => void
}

const handleLogout = () => {
  router.dismissTo('/')
}

const handleNotification = () => {
  router.push('/pages/userPages/notificationScreen')
}

export function UserHeader({ name }: UserHeaderProps) {
  return (
    <BaseHeader flexDirection="row">
      <View style={local.contentCol}>
        <Text style={local.title}>Colaborador</Text>
        <View style={[local.contentRow, { alignItems: 'center' }]}>
          <Text style={local.subtitle} numberOfLines={1}>
            {name}{' '}
          </Text>
          <TouchableOpacity onPress={handleNotification}>
            <Bell size={fonts.size.regular} color={color.white} />
          </TouchableOpacity>
        </View>
      </View>
      <TouchableOpacity onPress={handleLogout}>
        <LogOut size={fonts.size.large} color={color.white} />
      </TouchableOpacity>
    </BaseHeader>
  )
}

const local = StyleSheet.create({
  contentRow: {
    flexDirection: 'row',
  },
  contentCol: {
    flexDirection: 'column',
  },
  title: {
    fontFamily: fonts.style.bold,
    fontSize: fonts.size.compact,
    paddingVertical: geometries.spacing.tiny,
    color: color.white,
  },
  subtitle: {
    fontFamily: fonts.style.medium,
    fontSize: fonts.size.compact,
    paddingVertical: geometries.spacing.tiny,
    color: color.white,
    maxWidth: geometries.widths[60],
  },
})
