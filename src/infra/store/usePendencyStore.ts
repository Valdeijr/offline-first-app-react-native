import type { Pendency } from '@/core/types/pendencyType'
import { create } from 'zustand'

interface PendencyState {
  currentPendency: Pendency | null

  setCurrentPendency: (currentPendency: Pendency) => Promise<void>
  clearContext: () => void
}

export const usePendencyStore = create<PendencyState>((set, get) => ({
  currentPendency: null,

  setCurrentPendency: async (currentPendency: Pendency) => {
    set({ currentPendency })
  },

  clearContext: () => {
    set({ currentPendency: null })
  },
}))
