import type { EntityType, Photo } from '@/core/types/photoType'
import type { QRCodeData } from '@/core/types/qrCodeType'
import { copyAsync, deleteAsync, documentDirectory, getInfoAsync, makeDirectoryAsync } from 'expo-file-system'
import { launchCameraAsync, requestCameraPermissionsAsync } from 'expo-image-picker'
import { Alert } from 'react-native'
import { v4 as uuid } from 'uuid'

export function usePhotoManager(
  contextId: string,
  addPhoto: (photo: Omit<Photo, 'synced'>) => void,
  removePhoto: (id: string) => void,
  getPhotosByContext: (contextId: string) => Photo[]
) {
  function getFileNameFromUri(uri: string): string {
    return uri.split('/').pop() ?? `photo_${Date.now()}.jpg`
  }

  async function saveToAppStorage(originalUri: string): Promise<string> {
    const filename = getFileNameFromUri(originalUri)
    const photosDir = `${documentDirectory}photos/`
    const newPath = `${photosDir}${filename}`

    const dirInfo = await getInfoAsync(photosDir)
    if (!dirInfo.exists) {
      try {
        await makeDirectoryAsync(photosDir, { intermediates: true })
      } catch (error: any) {
        Alert.alert('Erro ao criar diretório:', error)
      }
    }
    await copyAsync({ from: originalUri, to: newPath })
    return newPath
  }

  async function PickPhoto(entityType: EntityType, projectContext: QRCodeData) {
    const { granted } = await requestCameraPermissionsAsync()
    if (!granted) {
      Alert.alert('Erro', 'Permissão para a câmera é necessária.')
      return
    }
    if (!projectContext) {
      Alert.alert('Erro', 'Contexto não encontrado para sincronização de foto.')
      return
    }

    const result = await launchCameraAsync({
      allowsEditing: true,
      quality: 0.8,
      base64: false,
    })

    if (!result.canceled && result.assets.length > 0) {
      try {
        const originalUri = result.assets[0].uri
        const storedUri = await saveToAppStorage(originalUri)

        const payload = {
          id: uuid(),
          uri: storedUri,
          contextId: contextId,
          areaDescription: projectContext.areaDescription,
          areaNumber: projectContext.areaNumber,
          panelType: projectContext.panelType,
          os: projectContext.os.toString(),
          entityType: entityType,
        }

        addPhoto(payload)
      } catch (error: any) {
        Alert.alert('Erro ao tirar foto:', error)
      }
    }
  }

  async function RemovePhoto(id: string, uri: string) {
    try {
      await deleteAsync(uri, { idempotent: true })
      removePhoto(id)
    } catch (error: any) {
      Alert.alert('Erro ao remover foto:', error)
    }
  }

  return {
    PickPhoto,
    RemovePhoto,
    Photos: getPhotosByContext(contextId).map(p => ({ id: p.id, uri: p.uri })),
  }
}
