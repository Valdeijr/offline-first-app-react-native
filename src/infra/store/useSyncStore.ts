import { create } from 'zustand'

export type SyncStatus = 'offline' | 'onlineApi' | 'onlineLocal'

type SyncStore = {
  status: SyncStatus
  syncing: boolean
  setSyncingTrue: () => void
  setSyncingFalse: () => void
  setStatus: (status: SyncStatus) => void
  isApiAvailable: () => boolean
}

export const useSyncStore = create<SyncStore>((set, get) => ({
  status: 'offline',
  syncing: false,
  setSyncingTrue: () => set({ syncing: true }),
  setSyncingFalse: () => {
    setTimeout(() => {
      set(state => ({
        syncing: false,
      }))
    }, 4000)
  },
  setStatus: status => set({ status }),
  isApiAvailable: () => get().status === 'onlineApi',
}))
