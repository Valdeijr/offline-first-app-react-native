import type { Photo } from '@/core/types/photoType'
import { deleteAsync } from 'expo-file-system'
import mine from 'mime'
import type { RealmAdapter } from '../api/adapter/RealmAdapter'
import type { RestAdapter } from '../api/adapter/RestAdapter'
import { PhotoRepository } from '../database/repositories/PhotoRepository'

export class PhotoProcessor<T> {
  constructor(
    private restAdapter: RestAdapter,
    private realmAdapter: RealmAdapter,
    private endpoint: string
  ) {}

  public async process(): Promise<{ success: number; failures: number }> {
    // const problem = await PendencyRepository.delete('12daae74-2cdc-4251-9478-86c192159d9f')
    // const allPhotos = await PhotoRepository.getAll()

    // await Promise.allSettled(
    //   allPhotos.map(async photo => {
    //     await this.realmAdapter.update(this.endpoint, photo.id, {
    //       synced: false,
    //       updatedAt: new Date(),
    //     })
    //   })
    // )

    const unsyncedPhotos = await PhotoRepository.getUnsynced()

    if (!unsyncedPhotos || unsyncedPhotos.length === 0) {
      console.log('[SYNC] Nenhuma foto para sincronizar')
      return { success: 0, failures: 0 }
    }

    console.log(`[SYNC] Encontradas ${unsyncedPhotos.length} fotos não sincronizadas`)

    const results = await Promise.allSettled(unsyncedPhotos.map(photo => this.syncPhoto(photo)))

    const success = results.filter(r => r.status === 'fulfilled').length
    const failures = results.length - success

    return { success, failures }
  }

  private async syncPhoto(photo: Photo) {
    const match = photo.uri.match(/photos\/(.+?)$/)
    const fileName = match?.[1] || `photo_${Date.now()}.jpg`

    const mimeType = mine.getType(photo.uri) || 'image/jpeg'

    if (!photo.entityType || !photo.entityId) {
      console.warn(`[SYNC] Foto ${photo.id} ignorada: falta entityType ou entityId`)
      return
    }

    const formData = new FormData()
    formData.append('file', {
      uri: photo.uri,
      name: fileName,
      type: mimeType,
    } as any)
    formData.append('areaDescription', photo.areaDescription)
    formData.append('areaNumber', photo.areaNumber)
    formData.append('panelType', photo.panelType)
    formData.append('os', photo.os)
    formData.append('entityType', photo.entityType)
    formData.append('entityId', photo.entityId)
    formData.append('originalName', fileName)

    try {
      await this.restAdapter.createMultipart(this.endpoint, formData)

      await this.realmAdapter.delete(this.endpoint, photo.id)
      await deleteAsync(photo.uri, { idempotent: true })

      console.log(`[SYNC] Item ${photo.id} sincronizado com sucesso`)
    } catch (error) {
      console.error(`[SYNC] Falha ao sincronizar item ${photo.id}:`, error)
      throw error
    }
  }
}
