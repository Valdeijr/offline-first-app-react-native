import type { SprintFlag } from '@/core/types/sprintType'
import { getSprintStatusColor } from '@/core/types/sprintType'
import { fonts } from '@/ui/themes/Fonts'
import { geometries } from '@/ui/themes/Geometries'
import { color } from '@/ui/themes/colors'
import { StyleSheet, Text, TouchableOpacity, type TouchableOpacityProps, View } from 'react-native'

type ReleaseSprintCardProps = TouchableOpacityProps & {
  title: string
  active: boolean
  selected: boolean
  createdAt: Date | undefined
  flag?: SprintFlag
}

export function ReleaseSprintCard({ title, active, flag, createdAt, selected, ...props }: ReleaseSprintCardProps) {
  return (
    <TouchableOpacity
      {...props}
      disabled={active}
      style={[
        local.container,
        active && { opacity: 0.6 },
        selected && { borderWidth: 2, borderColor: color.green.main },
      ]}
    >
      <View style={local.header}>
        <View style={local.indentify}>
          <View
            style={[local.flag, flag ? { backgroundColor: getSprintStatusColor(flag) } : { borderColor: color.white }]}
          />
          <Text style={local.title}>{title}</Text>
        </View>
        {createdAt && (
          <View style={local.dataColumn}>
            <Text style={local.dataLabel}>Criado em:</Text>
            <Text style={local.data}>{createdAt.toLocaleDateString()}</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  )
}

const local = StyleSheet.create({
  container: {
    alignItems: 'flex-start',
    padding: geometries.spacing.tiny,
    borderRadius: geometries.rounded.medium,
    marginTop: geometries.spacing.small,
    borderWidth: 2,
    borderColor: color.transparent,
  },
  header: {
    width: geometries.widths[85],
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: geometries.spacing.tiny,
  },
  indentify: {
    flexDirection: 'row',
    alignItems: 'center',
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

  dataLabel: {
    color: color.icon,
    marginRight: geometries.spacing.tiny,
    alignSelf: 'flex-end',
  },
  data: {
    color: color.icon,
    flexWrap: 'wrap',
    maxWidth: geometries.widths[30],
    alignSelf: 'flex-end',
  },
  dataColumn: {
    flexDirection: 'column',
    paddingRight: geometries.spacing.compact,
    alignItems: 'center',
  },
})
