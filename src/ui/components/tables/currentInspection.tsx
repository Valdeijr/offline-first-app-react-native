import type { Collaborator } from '@/core/types/collaboratorType'
import type { QRCodeData } from '@/core/types/qrCodeType'
import { CollaboratorRepository } from '@/infra/database/repositories/CollaboratorRepository'
import { color } from '@/ui/themes/colors'
import { fonts } from '@/ui/themes/fonts'
import { geometries } from '@/ui/themes/geometries'
import { useEffect, useState } from 'react'
import { StyleSheet, Text } from 'react-native'

type CurrentInspectionProps = {
  data?: QRCodeData | null
}

export function CurrentInspection({ data }: CurrentInspectionProps) {
  const [loading, setLoading] = useState(true)
  const [manager, setManager] = useState<Collaborator | null>(null)

  useEffect(() => {
    const getManager = async () => {
      setLoading(true)
      if (!data?.managerId) {
        setLoading(false)
        return
      }
      const manager = await CollaboratorRepository.getByCode(data.managerId.toString())
      setManager(manager)
      setLoading(false)
    }
    getManager()
  }, [])

  return (
    <>
      <Text style={local.item}>Cliente: {data?.clientName}</Text>
      <Text style={local.item}>DVT: {data?.areaDescription}</Text>
      <Text style={local.item}>OS: {data?.os}</Text>
      <Text style={local.item}>Coluna: {data?.column}</Text>
      <Text style={local.item}>Descrição: {data?.productDescription}</Text>
      <Text style={local.item}>Gestor do projeto: {loading ? data?.managerId : manager?.name}</Text>
    </>
  )
}

const local = StyleSheet.create({
  item: {
    flexWrap: 'wrap',
    textAlign: 'left',
    color: color.white,
    borderBottomWidth: 2,
    fontSize: fonts.size.small,
    width: geometries.widths[75],
    borderBottomColor: color.white,
    fontFamily: fonts.style.regular,
    padding: geometries.spacing.small,
  },
})
