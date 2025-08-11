import type { SprintCards } from '@/core/types/sprintType'
import { useQcUser } from '@/features/realm/hooks/useQcUser'
import { useInspectionStore } from '@/infra/store/useInspectionStore'
import { SprintSection } from '@/ui/components/sections/sprintSection'
import { CurrentInspection } from '@/ui/components/tables/currentInspection'

import { color } from '@/ui/themes/colors'
import { geometries } from '@/ui/themes/geometries'
import { useEffect, useState } from 'react'
import { StyleSheet, View } from 'react-native'

export function SprintInspection() {
  const { qrData } = useInspectionStore()

  const { getQcContext, mutationContextSprint } = useQcUser()
  const [sprintCards, setSprintCards] = useState<SprintCards[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      const context = await getQcContext()
      if (context) {
        const cards = await mutationContextSprint(context)
        setSprintCards(cards)
      }
      setLoading(false)
    }
    loadData()
  }, [])

  return (
    <View style={local.container}>
      <View style={local.table}>
        <CurrentInspection data={qrData} />
      </View>
      {!loading && <SprintSection cards={sprintCards} />}
    </View>
  )
}

const local = StyleSheet.create({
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
