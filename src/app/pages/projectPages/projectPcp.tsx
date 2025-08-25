import { usePcpUser } from '@/features/realm/hooks/usePcpUser'
import { useInspectionStore } from '@/infra/store/useInspectionStore'
import { SprintHeader } from '@/ui/components/headers/sprintHeader'
import { InspectionSection } from '@/ui/components/sections/inspectionSection'
import { StatusColumnSection } from '@/ui/components/sections/statusColumnSection'
import { CurrentInspection } from '@/ui/components/tables/currentInspection'

import { fonts } from '@/ui/themes/Fonts'
import { geometries } from '@/ui/themes/Geometries'
import { color } from '@/ui/themes/colors'
import { useEffect, useState } from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'

export default function InspectionPcp() {
  const { getPcpContext } = usePcpUser()
  const { qrData } = useInspectionStore()
  const [loading, setLoading] = useState(true)
  const [activeSection, setActiveSection] = useState<'inspection' | 'column'>('inspection')

  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      await getPcpContext()
      setLoading(false)
    }
    loadData()
  }, [])

  const renderSection = () => {
    if (activeSection === 'inspection') return <InspectionSection />
    if (activeSection === 'column') return <StatusColumnSection />
    return null
  }

  return (
    <View style={local.container}>
      <SprintHeader>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <TouchableOpacity onPress={() => setActiveSection('inspection')}>
            <Text style={[local.textBase, activeSection === 'inspection' ? local.textActive : local.textInactive]}>
              Inspeção
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setActiveSection('column')}>
            <Text style={[local.textBase, activeSection === 'column' ? local.textActive : local.textInactive]}>
              Coluna
            </Text>
          </TouchableOpacity>
        </View>
      </SprintHeader>
      <View style={local.table}>
        <CurrentInspection data={qrData} />
      </View>
      {!loading && <View style={local.container}>{renderSection()}</View>}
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
  textBase: {
    fontSize: fonts.size.regular,
    fontFamily: fonts.style.bold,
    paddingVertical: geometries.spacing.regular,
    paddingHorizontal: geometries.spacing.small,
  },
  textActive: {
    color: color.white,
    borderBottomWidth: 4,
    borderBottomColor: color.white,
  },
  textInactive: {
    fontSize: fonts.size.small,
    color: color.white,
  },
})
