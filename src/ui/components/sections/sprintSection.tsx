import { fonts } from '@/ui/themes/Fonts'
import { geometries } from '@/ui/themes/Geometries'
import { color } from '@/ui/themes/colors'
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native'

import type { SprintCards, SprintFlag } from '@/core/types/sprintType'
import { SprintCard } from '@/features/inspection/components/sprintCard'
import { router } from 'expo-router'

type SprintSectionProps = {
  cards: SprintCards[]
}

const handleCardPress = async (item: SprintCards) => {
  if (!item.isCreated) return
  if (item.name === 'Testes') {
    Alert.alert('Atenção', 'Esta seção ainda não está implementada.')
    return
  }
  router.push({
    pathname: '/pages/inspectionPages/inspection',
    params: { sprint: item.name, sprintId: item.id, key: item.key },
  })
}

export function SprintSection({ cards }: SprintSectionProps) {
  return (
    <View style={local.container}>
      <Text style={local.title}>Formulários disponíveis</Text>
      <FlatList
        data={cards}
        keyExtractor={item => item.key}
        renderItem={({ item }) => (
          <SprintCard
            title={item.name}
            total={item.steps?.total ?? 0}
            done={item.steps?.done ?? 0}
            pending={item.steps?.pending ?? 0}
            active={item.isCreated}
            flag={item.flag as SprintFlag}
            onPress={() => handleCardPress(item)}
          />
        )}
        contentContainerStyle={local.flatlist}
        showsVerticalScrollIndicator={false}
      />
    </View>
  )
}

const local = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginHorizontal: geometries.spacing.large,
  },
  title: {
    color: color.white,
    alignSelf: 'flex-start',
    fontFamily: fonts.style.bold,
    fontSize: fonts.size.compact,
    paddingVertical: geometries.spacing.small,
  },
  flatlist: {
    gap: geometries.spacing.tiny,
    width: geometries.widths[85],
    paddingBottom: geometries.spacing.large,
  },
})
