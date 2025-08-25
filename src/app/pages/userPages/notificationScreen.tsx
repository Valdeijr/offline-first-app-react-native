import NotificationHeader from '@/ui/components/headers/notificationHeader'
import { NotificationSection } from '@/ui/components/sections/notificationSection'
import { fonts } from '@/ui/themes/Fonts'
import { geometries } from '@/ui/themes/Geometries'
import { color } from '@/ui/themes/colors'
import { FlatList, StyleSheet, Text, View } from 'react-native'

export default function NotificationScreen() {
  const notifications = [
    { id: '1', message: 'Nova atualização disponível!' },
    { id: '2', message: 'Sua assinatura foi renovada com sucesso.' },
    { id: '3', message: 'Você tem uma nova mensagem.' },
    { id: '4', message: 'Liberado Inspeção.' },
    { id: '5', message: 'Liberado Montagem.' },
    { id: '6', message: 'Liberado para testes.' },
  ]

  return (
    <View style={local.container}>
      <NotificationHeader>
        <Text style={local.title}>Notificações</Text>
      </NotificationHeader>
      <FlatList
        data={notifications}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <NotificationSection notifications={[item]} />}
      />
    </View>
  )
}

const local = StyleSheet.create({
  title: {
    marginTop: geometries.spacing.compact,
    marginRight: geometries.spacing.immense,
    color: color.white,
    alignSelf: 'center',
    fontFamily: fonts.style.bold,
    fontSize: fonts.size.large,
    paddingVertical: geometries.spacing.small,
    marginHorizontal: geometries.spacing.large,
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
  container: {
    flex: 1,
    backgroundColor: color.background,
  },
  table: {
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: color.green.main,
    paddingTop: geometries.spacing.tiny,
    borderRadius: geometries.rounded.regular,
    paddingBottom: geometries.spacing.regular,
    marginVertical: geometries.spacing.regular,
    marginHorizontal: geometries.spacing.large,
  },
})
