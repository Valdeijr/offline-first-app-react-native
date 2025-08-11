import type { QRCodeData } from '@/core/types/qrCodeType'
import { color } from '@/ui/themes/colors'
import { fonts } from '@/ui/themes/fonts'
import { geometries } from '@/ui/themes/geometries'
import { StyleSheet, Text, View } from 'react-native'

type StepInspectionProps = {
  data?: QRCodeData | null
}

export function StepInspectionHeader({ data }: StepInspectionProps) {
  return (
    <View style={local.container}>
      <Text style={[local.text, { color: color.green.main }]}>DVT:</Text>
      <Text style={local.text}>{data?.areaDescription.split(' ')[0].replace('DVT', '')}</Text>
      <Text style={local.text}>|</Text>
      <Text style={[local.text, { color: color.green.main }]}>OS:</Text>
      <Text style={local.text}>{data?.os}</Text>
      <Text style={local.text}>|</Text>
      <Text style={[local.text, { color: color.green.main }]}>Coluna:</Text>
      <Text style={local.text}>{data?.column}</Text>
    </View>
  )
}

const local = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: color.white,
    marginBottom: geometries.spacing.regular,
  },
  text: {
    color: color.white,
    fontSize: fonts.size.small,
    fontFamily: fonts.style.regular,
    paddingVertical: geometries.spacing.small,
    paddingHorizontal: geometries.spacing.tiny,
  },
})
