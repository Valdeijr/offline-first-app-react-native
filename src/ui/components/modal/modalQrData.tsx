import type { QRCodeData } from '@/core/types/qrCodeType'
import { useScanCheck } from '@/features/realm/hooks/useScanCheck'
import { FilterUserMiddleware } from '@/infra/auth/middleware/FilterUserMiddleware'
import { useInspectionStore } from '@/infra/store/useInspectionStore'
import { ButtonGray } from '@/ui/components/buttons/buttonGray'
import { ButtonGreen } from '@/ui/components/buttons/buttonGreen'
import { CurrentInspection } from '@/ui/components/tables/currentInspection'
import { color } from '@/ui/themes/colors'
import { fonts } from '@/ui/themes/fonts'
import { geometries } from '@/ui/themes/geometries'
import { modal } from '@/ui/themes/modal'
import AlertCircle from 'lucide-react-native/dist/esm/icons/circle-alert'
import { useCallback } from 'react'
import { Modal, type ModalProps, StyleSheet, Text, View } from 'react-native'

type ModalQrDataProps = ModalProps & {
  dataRead: QRCodeData | null
  onClose: () => void
}

export function ModalQrData({ dataRead, onClose, ...props }: ModalQrDataProps) {
  const { setQrData } = useInspectionStore()
  const { setProjectId, setColumnId } = useInspectionStore()

  const middleware = FilterUserMiddleware.getInstance()

  const handleConfirm = useCallback(async () => {
    if (!dataRead) return
    setQrData(dataRead)
    try {
      await useScanCheck(dataRead, setProjectId, setColumnId)
    } catch (error) {
      console.error('Error processing QR code data:', error)
    }
    middleware.AppVerify()
  }, [])

  return (
    <Modal {...props} transparent={true} animationType="fade">
      <View style={modal.container}>
        <View style={modal.content}>
          <AlertCircle size={fonts.icon.small} color={color.warning} />
          <Text style={modal.title}>Confirme as informações antes de continuar</Text>
          <CurrentInspection data={dataRead} />
          <View style={modal.actions}>
            <ButtonGray title="Escanear novamente" onPress={onClose} width={geometries.widths[35]} />
            <ButtonGreen title="Confirmar" width={geometries.widths[35]} onPress={handleConfirm} />
          </View>
        </View>
      </View>
    </Modal>
  )
}

const local = StyleSheet.create({
  item: {
    flexWrap: 'wrap',
    textAlign: 'left',
    color: color.white,
    borderBottomWidth: 2,
    fontSize: fonts.size.small,
    width: geometries.widths[70],
    borderBottomColor: color.white,
    fontFamily: fonts.style.regular,
    padding: geometries.spacing.small,
  },
})
