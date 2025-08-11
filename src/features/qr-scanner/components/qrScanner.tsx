import { ButtonGreen } from '@/ui/components/buttons/buttonGreen'
import { geometries } from '@/ui/themes/geometries'
import { CameraView } from 'expo-camera'
import { Modal, type ModalProps, StyleSheet, View } from 'react-native'

import { color } from '@/ui/themes/colors'
import { fonts } from '@/ui/themes/fonts'

import Scan from 'lucide-react-native/dist/esm/icons/scan'
import { useCallback, useEffect, useState } from 'react'

type QrScannerProps = ModalProps & {
  onClose: () => void
  onScanned: (data: string) => void
}

export function QrScanner({ onClose, onScanned, ...props }: QrScannerProps) {
  const [alreadyScanned, setAlreadyScanned] = useState(false)

  const handleScan = useCallback(
    ({ data }: { data: string }) => {
      if (!alreadyScanned) {
        setAlreadyScanned(true)
        onScanned(data)
      }
    },
    [alreadyScanned, onScanned]
  )

  useEffect(() => {
    if (!props.visible) {
      setAlreadyScanned(false)
    }
  }, [props.visible])

  return (
    <Modal {...props} transparent={true}>
      <CameraView style={{ flex: 1 }} onBarcodeScanned={handleScan} />
      <View style={local.target}>
        <Scan size={fonts.icon.immense} color={color.overlay} />
      </View>
      <View style={local.action}>
        <ButtonGreen title="Cancelar" onPress={onClose} />
      </View>
    </Modal>
  )
}

const local = StyleSheet.create({
  action: {
    width: geometries.widths[50],
    position: 'absolute',
    alignSelf: 'center',
    bottom: geometries.spacing.large,
  },
  target: {
    position: 'absolute',
    height: geometries.heights[100],
    justifyContent: 'center',
    alignSelf: 'center',
    backgroundColor: color.transparent,
  },
})
