import { create } from 'zustand'

interface ConnectionState {
  isOnline: boolean
  setConnectionStatus: (status: boolean) => void
}

export const useConnectionStore = create<ConnectionState>(set => ({
  isOnline: navigator.onLine,
  setConnectionStatus: (status: boolean) => set({ isOnline: status }),
}))
