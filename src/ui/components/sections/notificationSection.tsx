import { color } from '@/ui/themes/colors'
import { fonts } from '@/ui/themes/fonts'
import { geometries } from '@/ui/themes/geometries'
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native'
import Trash2 from 'lucide-react-native/dist/esm/icons/trash-2'
import dayjs from 'dayjs'
import timezone from 'dayjs/plugin/timezone'
import utc from 'dayjs/plugin/utc'

dayjs.extend(utc)
dayjs.extend(timezone)

interface Notification {
  id: string;
  message: string;
}

interface NotificationProps {
  notifications: Notification[];
}

export function NotificationSection({ notifications }: NotificationProps) {

  const handleDelete = async () => {
    console.log('Notificação deletada')
  }

  const dateTime = dayjs().tz('America/Sao_Paulo').format('DD/MM/YYYY HH:mm:ss')

  return (
    <View>
      {notifications.map((notification) => (
        <View key={notification.id}>
          <View>
            <Text style={local.dateTimeText}>{dateTime}</Text>
          </View>
          <View style={local.table}>
            <Text style={local.item}>{notification.message}</Text>
            <TouchableOpacity onPress={handleDelete}>
              <Trash2 style={local.deleteButton} />
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </View>
  )
}

const local = StyleSheet.create({
  table: {
    flexDirection: 'row',
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: color.green.main,
    paddingTop: geometries.spacing.tiny,
    borderRadius: geometries.rounded.regular,
    paddingBottom: geometries.spacing.tiny,
    marginVertical: geometries.spacing.regular,
    marginHorizontal: geometries.spacing.large,
  },
  dateTimeText: {
    color: color.white,
    fontSize: fonts.size.tiny,
    fontFamily: fonts.style.regular,
    textAlign: 'right',
    marginRight: 35,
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
  deleteButton: {
    color: color.error,
    marginVertical: geometries.spacing.regular,
    borderRadius: geometries.rounded.regular,
  },
  item: {
    flexWrap: 'wrap',
    textAlign: 'left',
    color: color.white,
    fontSize: fonts.size.small,
    width: geometries.widths[75],
    borderBottomColor: color.white,
    fontFamily: fonts.style.regular,
    padding: geometries.spacing.small,
  },
})
