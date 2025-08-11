import type { Photo } from '@/core/types/photoType'
import { create } from 'zustand'

interface PhotoStore {
  photos: Photo[]
  addPhoto: (photo: Omit<Photo, 'synced'>) => void
  removePhotoById: (id: string) => void
  getPhotosByContext: (contextId: string) => Photo[]
  clearPhotosByContext: (contextId: string) => void
  markAsSynced: (uri: string) => void
}

export const usePhotoStore = create<PhotoStore>((set, get) => ({
  photos: [],

  addPhoto: photo =>
    set(state => ({
      photos: [...state.photos, { ...photo, synced: false }],
    })),

  removePhotoById: id =>
    set(state => ({
      photos: state.photos.filter(p => p.id !== id),
    })),

  markAsSynced: uri =>
    set(state => ({
      photos: state.photos.map(p => (p.uri === uri ? { ...p, synced: true } : p)),
    })),

  getPhotosByContext: contextId => get().photos.filter(p => p.contextId === contextId),

  clearPhotosByContext: (contextId: string) =>
    set(state => ({
      photos: state.photos.filter(p => p.contextId !== contextId),
    })),
}))
