import { fonts } from '@/ui/themes/Fonts'
import { geometries } from '@/ui/themes/Geometries'
import { color } from '@/ui/themes/colors'
import { useEffect, useState } from 'react'
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native'

import type { SprintCards, SprintFlag } from '@/core/types/sprintType'
import { ReleaseSprintCard } from '@/features/inspection/components/releaseSprintCard'
import { usePcpUser } from '@/features/realm/hooks/usePcpUser'

import { useReleaseSprint } from '@/features/realm/hooks/useReleaseSprint'
import { ButtonGray } from '../buttons/buttonGray'
import { ButtonGreen } from '../buttons/buttonGreen'

export function InspectionSection() {
  const [selectedKeys, setSelectedKeys] = useState<string[]>([])
  const [cards, setCards] = useState<SprintCards[]>([])
  const { mutationPcpContextSprint } = usePcpUser()

  useEffect(() => {
    const loadSprints = async () => {
      const cards = await mutationPcpContextSprint()
      setCards(cards)
    }
    loadSprints()
  }, [])

  const toggleSelection = (key: string) => {
    setSelectedKeys(prev => (prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]))
  }

  const handleCreateSelected = async () => {
    for (const key of selectedKeys) {
      console.log(key)
      if (key === 'testes') {
        Alert.alert('Atenção', 'Esta seção ainda não está implementada.')
        return
      }
      await useReleaseSprint(key)
    }

    const updatedCards = await mutationPcpContextSprint()
    setCards(updatedCards)
    setSelectedKeys([])
  }

  const handleCreateAll = async () => {
    const confirm = await new Promise<'YES' | null>(resolve => {
      Alert.alert(
        'Confirmação',
        'Tem certeza que deseja liberar todas?',
        [
          { text: 'Cancelar', onPress: () => resolve(null), style: 'cancel' },
          { text: 'Confirmar', onPress: () => resolve('YES') },
        ],
        { cancelable: true }
      )
    })
    if (confirm !== 'YES') return

    const availableKeys = cards.filter(card => !card.isCreated).map(card => card.key)

    for (const key of availableKeys) {
      if (key !== 'testes') {
        await useReleaseSprint(key)
      }
    }

    const updatedCards = await mutationPcpContextSprint()
    setCards(updatedCards)
    setSelectedKeys([])
  }

  return (
    <View style={local.container}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Text style={local.title}>Inspeções à liberar</Text>
        <ButtonGray title="Liberar todos" onPress={handleCreateAll} width={geometries.widths[35]} />
      </View>

      <FlatList
        data={cards}
        keyExtractor={item => item.key}
        renderItem={({ item }) => {
          const selected = selectedKeys.includes(item.key)
          return (
            <ReleaseSprintCard
              title={item.name}
              active={!!item.createdAt}
              selected={selected}
              flag={item.flag as SprintFlag}
              disabled={item.isCreated}
              onPress={() => toggleSelection(item.key)}
              createdAt={item.createdAt}
            />
          )
        }}
        ListFooterComponent={
          <View style={{ marginTop: geometries.spacing.regular, alignItems: 'center' }}>
            <View
              style={{
                opacity: selectedKeys.length === 0 ? 0.5 : 1,
              }}
              pointerEvents={selectedKeys.length === 0 ? 'none' : 'auto'}
            >
              <ButtonGreen
                title="Criar Inspeção"
                width={geometries.widths[60]}
                disabled={selectedKeys.length === 0}
                onPress={handleCreateSelected}
              />
            </View>
          </View>
        }
        contentContainerStyle={local.flatlist}
        showsVerticalScrollIndicator={false}
      />
    </View>
  )
}

const local = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    marginHorizontal: geometries.spacing.large,
  },
  title: {
    marginRight: geometries.spacing.immense,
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
