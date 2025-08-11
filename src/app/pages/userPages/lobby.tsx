import type { QRCodeData } from '@/core/types/qrCodeType'
import { QrScanner } from '@/features/qr-scanner/components/qrScanner'
import { useQRScanner } from '@/features/qr-scanner/hooks/useQrScanner'
import { useAuth } from '@/infra/auth/useAuth'
import { useUserStore } from '@/infra/store/useUserStore'
import { SyncController } from '@/infra/sync/syncController'
import { ButtonGray } from '@/ui/components/buttons/buttonGray'
import { Loader } from '@/ui/components/common/loader'
import { UserHeader } from '@/ui/components/headers/userHeader'
import { ModalQrData } from '@/ui/components/modal/modalQrData'
import { color } from '@/ui/themes/colors'
import { fonts } from '@/ui/themes/fonts'
import { geometries } from '@/ui/themes/geometries'
import { router } from 'expo-router'
import QrCode from 'lucide-react-native/dist/esm/icons/qr-code'
import { useCallback, useEffect, useState } from 'react'
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'

export default function UserScreen() {
  const { logout } = useAuth()
  // if (!isAuthenticated) router.replace('/')
  const [isDevelopement, setIsDevelopement] = useState(false)
  const [isScanVisible, setIsScanVisible] = useState<boolean>(false)
  const [isConfirmVisible, setIsConfirmVisible] = useState<boolean>(false)
  const [qrData, setQrData] = useState<QRCodeData | null>(null)
  //Controle aprimorado do disparo do Scanner
  const [alreadyScanned, setAlreadyScanned] = useState(false)

  const handleScanOpen = () => setIsScanVisible(true)
  const handleConfirmOpen = () => setIsConfirmVisible(true)
  const handleConfirmClose = () => setIsConfirmVisible(false)
  const handleScanClose = () => {
    setIsScanVisible(false)
    setAlreadyScanned(true)
  }

  //Protegendo o sistema de sync com chamada unica
  const startSync = useCallback(() => {
    SyncController.getInstance().startSync()
  }, [])

  useEffect(() => {
    if (user?.codeMega === '0000') {
      setIsDevelopement(true)
    } else {
      setIsDevelopement(false)
    }
  }, [])

  useEffect(() => {
    startSync()
  }, [startSync])

  // UseEffect para desfazer os states ao sair da pagina
  useEffect(() => {
    return () => {
      setIsScanVisible(false)
      setIsConfirmVisible(false)
    }
  }, [])

  const { user } = useUserStore()

  const handleLogout = () => {
    logout()
    router.dismissTo('/')
  }

  const handleScan = useCallback((data: QRCodeData) => {
    if (alreadyScanned) return
    setAlreadyScanned(true)
    handleScanClose()
    setQrData(data)
    handleConfirmOpen()
  }, [])

  const handleRescan = useCallback(() => {
    setAlreadyScanned(true)
    handleConfirmClose()
    setQrData(null)
    handleScanOpen()
  }, [])

  const { handleRawScan } = useQRScanner({ visible: isScanVisible, onClose: handleScanClose, onScan: handleScan })

  return (
    <View style={local.container}>
      <UserHeader name={user?.name || 'Usuário'} onPress={handleLogout} />
      <View style={local.content}>
        <View style={local.contentRow}>
          <Text style={[local.text, local.span]}>Escaneie </Text>
          <Text style={local.text}>o QR Code </Text>
        </View>
        <Text style={local.p}>Inicie uma inspeção escaneando o QR Code localizado na parte externa do painel. </Text>
        <TouchableOpacity onPress={handleScanOpen}>
          <QrCode size={fonts.icon.large} color={color.white} />
        </TouchableOpacity>
        {isDevelopement && (
          <ButtonGray
            onPress={() => router.push('/pages/dev/devTools')}
            title="DEV TOOLS"
            width={geometries.widths[80]}
          />
        )}
        <QrScanner visible={isScanVisible} onClose={handleScanClose} onScanned={handleRawScan} />
        {qrData && <ModalQrData visible={isConfirmVisible} dataRead={qrData} onClose={handleRescan} />}
      </View>
      <Loader />
    </View>
  )
}

const local = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.gray.main,
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: geometries.spacing.large,
    marginTop: geometries.heights[10],
  },
  contentRow: {
    flexDirection: 'row',
  },
  p: {
    paddingHorizontal: geometries.spacing.large,
    fontFamily: fonts.style.regular,
    fontSize: fonts.size.regular,
    color: color.white,
    textAlign: 'center',
  },
  text: {
    color: color.white,
    fontSize: fonts.size.large,
    fontFamily: fonts.style.bold,
  },
  span: {
    color: color.green.main,
  },
})
