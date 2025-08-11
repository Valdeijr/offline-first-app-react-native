import { useCameraPermissions } from 'expo-camera'
import { useEffect, useRef } from 'react'
import { Alert } from 'react-native'
import type { QRCodeData } from '../../../core/types/qrCodeType'
import { extractDataFromQRCode } from '../services/qrService'

interface UseQRScannerProps {
  visible: boolean
  onClose: () => void
  onScan: (data: QRCodeData) => void
}

export function useQRScanner({ visible, onClose, onScan }: UseQRScannerProps) {
  const [permission, requestPermission] = useCameraPermissions()
  const lock = useRef(false)

  useEffect(() => {
    if (visible) {
      ;(async () => {
        const { granted } = await requestPermission()
        if (!granted) {
          Alert.alert('Erro', 'Permissão para a câmera é necessária.')
          onClose()
        }
        lock.current = false
      })()
    }
  }, [visible])

  const handleRawScan = (raw: string) => {
    if (lock.current) return

    const parsed = extractDataFromQRCode(raw)

    if (!parsed) {
      Alert.alert('Erro', 'QR Code inválido ou mal formatado.')
      return
    }

    lock.current = true
    onScan(parsed)
  }

  return {
    hasPermission: permission?.granted,
    handleRawScan,
  }
}
