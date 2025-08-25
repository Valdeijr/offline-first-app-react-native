import type { PendenciesWithSprint, PendencyStatus } from '@/core/types/pendencyType'
import type { Step } from '@/core/types/stepType'
import { PendencyCard } from '@/features/pendency/components/pendencyCard'
import { useQcUser } from '@/features/realm/hooks/useQcUser'
import { fonts } from '@/ui/themes/Fonts'
import { geometries } from '@/ui/themes/Geometries'
import { color } from '@/ui/themes/colors'
import { useEffect, useState } from 'react'
import { FlatList, StyleSheet, Text, View } from 'react-native'
import { ButtonFilter } from '../buttons/buttonFilter'

const pendencyStatusLabels: { value: PendencyStatus; label: string }[] = [
  { value: 'Pending', label: 'Pendente' },
  { value: 'Verified', label: 'Verificado' },
  { value: 'Adjusted', label: 'Ajustado' },
  { value: 'NotApproved', label: 'Não Aprovado' },
  { value: 'PendencyOfShipping', label: 'Pendência de Envio' },
]

type PendencyDescriptionProps = {
  currentStep: Step | undefined
}

const handlePendencyCardPress = async () => {
  console.log('EU TO AQUIIIIIIIIIII')
}

export function SprintPendencySection({ currentStep }: PendencyDescriptionProps) {
  const { getQcContextPendencyOfInspection } = useQcUser()
  const [loading, setLoading] = useState(true)

  const [pendencies, setPendencies] = useState<PendenciesWithSprint>([])
  const [sprintNames, setSprintNames] = useState<string[]>([])

  useEffect(() => {
    const fetchPendencies = async () => {
      setLoading(true)
      const pendencies: PendenciesWithSprint = await getQcContextPendencyOfInspection()
      setPendencies(pendencies)
      const uniqueSprintNames = Array.from(new Set(pendencies.map(p => p.sprintName)))
      setSprintNames(uniqueSprintNames)
      setLoading(false)
    }
    fetchPendencies()
  }, [])

  const [selectedStatus, setSelectedStatus] = useState<PendencyStatus | null>(null)
  const [selectedSprint, setSelectedSprint] = useState<string | null>(null)

  const filteredPendencies = pendencies
    .filter(p => !selectedSprint || p.sprintName === selectedSprint)
    .flatMap(p => p.pendencies.filter(pend => !selectedStatus || pend.status === selectedStatus))

  return (
    <View style={local.container}>
      <View style={local.headerContainer}>
        <View
          style={{
            flexDirection: 'row',
            gap: 10,
            justifyContent: 'space-between',
            marginVertical: geometries.spacing.compact,
          }}
        >
          <View>
            <Text style={local.subtitle}>Status</Text>
            <ButtonFilter
              placeholder="Status"
              data={pendencyStatusLabels}
              selectedValue={selectedStatus}
              onSelect={setSelectedStatus}
            />
          </View>
          <View>
            <Text style={local.subtitle}>Sprint</Text>
            <ButtonFilter
              placeholder="Sprint"
              data={sprintNames.map(name => ({ label: name, value: name }))}
              selectedValue={selectedSprint}
              onSelect={setSelectedSprint}
            />
          </View>
        </View>
      </View>
      <View style={local.cardsContainer}>
        {!loading && (
          <FlatList
            data={filteredPendencies}
            keyExtractor={item => item.id}
            renderItem={({ item }) => <PendencyCard pendency={item} onPress={() => handlePendencyCardPress()} />}
            ListEmptyComponent={<Text style={local.text}>Nenhuma pendência encontrada</Text>}
            contentContainerStyle={{ flexGrow: 1, paddingBottom: geometries.spacing.tiny }}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </View>
  )
}

const local = StyleSheet.create({
  container: {
    flex: 1,
  },
  cardsContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: geometries.spacing.immense,
  },
  headerContainer: {
    justifyContent: 'center',
    alignItems: 'flex-start',
    paddingHorizontal: geometries.spacing.medium,
  },
  title: {
    marginTop: geometries.spacing.compact,
    marginBottom: geometries.spacing.small,
    color: color.white,
    fontFamily: fonts.style.bold,
    fontSize: fonts.size.regular,
  },
  subtitle: {
    marginBottom: 4,
    color: color.white,
    fontFamily: fonts.style.regular,
    fontSize: fonts.size.compact,
  },
  text: {
    flex: 1,
    color: color.white,
    fontSize: fonts.size.small,
    fontFamily: fonts.style.regular,
    padding: geometries.spacing.small,
  },
})
