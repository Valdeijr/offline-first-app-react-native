import { fonts } from '@/ui/themes/Fonts'
import { geometries } from '@/ui/themes/Geometries'
import { color } from '@/ui/themes/colors'
import { StyleSheet, Text, TouchableOpacity, type TouchableOpacityProps, View } from 'react-native'

import { type SprintFlag, getSprintStatusColor } from '@/core/types/sprintType'
import ChevronRight from 'lucide-react-native/dist/esm/icons/chevron-right'

type SprintCardProps = TouchableOpacityProps & {
  title: string
  total: number
  done: number
  pending: number
  active: boolean
  flag?: SprintFlag
}

export function SprintCard({ title, total, done, pending, active, flag, ...props }: SprintCardProps) {
  return (
    <TouchableOpacity
      {...props}
      disabled={!active}
      style={[local.container, !active && { opacity: 0.4 }, { borderColor: color.green.main }]}
    >
      <ChevronRight size={fonts.icon.small} color={color.green.main} style={local.icon} />
      <View style={local.header}>
        <View style={[local.flag, flag && { backgroundColor: getSprintStatusColor(flag), borderColor: color.white }]} />
        <Text style={local.title}>{title}</Text>
      </View>
      <View style={local.stats}>
        <Text style={local.stat}>{total} Critérios totais</Text>
        <Text style={local.stat}>{done} Concluído</Text>
        <Text style={local.stat}>{pending} Pendentes</Text>
      </View>
    </TouchableOpacity>
  )
}

const local = StyleSheet.create({
  container: {
    backgroundColor: color.gray.light,
    padding: geometries.spacing.regular,
    borderRadius: geometries.rounded.medium,
    marginBottom: geometries.spacing.regular,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginBottom: geometries.spacing.small,
  },
  title: {
    color: color.white,
    fontSize: fonts.size.medium,
    fontFamily: fonts.style.bold,
  },
  flag: {
    borderWidth: 2,
    borderColor: color.gray.light,
    width: geometries.spacing.regular,
    height: geometries.spacing.regular,
    marginRight: geometries.spacing.small,
    borderRadius: geometries.rounded.small,
  },
  stats: {
    marginTop: geometries.spacing.small,
  },
  stat: {
    fontSize: fonts.size.small,
    color: color.white,
    fontFamily: fonts.style.medium,
  },
  icon: {
    position: 'absolute',
    right: geometries.spacing.tiny,
    top: geometries.spacing.immense,
  },
})
