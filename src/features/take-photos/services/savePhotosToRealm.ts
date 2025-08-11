import type { Photo } from '@/core/types/photoType'
import { PhotoRepository } from '@/infra/database/repositories/PhotoRepository'
import { Alert } from 'react-native'

export async function savePhotosToRealm(photos: Photo[], entityId: string, clearCallback?: () => void) {
  try {
    const photosToSave = await Promise.all(
      photos.map(async photo => {
        await PhotoRepository.create({
          id: photo.id,
          uri: photo.uri,
          contextId: photo.contextId,
          areaDescription: photo.areaDescription,
          areaNumber: photo.areaNumber,
          panelType: photo.panelType,
          os: photo.os,
          entityType: photo.entityType,
          entityId: entityId,
          synced: false,
          updatedAt: new Date(),
          createdAt: new Date(),
        })
        return photo
      })
    )
    if (clearCallback) clearCallback()
    return photosToSave
  } catch (error: any) {
    Alert.alert('Erro ao salvar fotos:', error)
    return []
  }
}
