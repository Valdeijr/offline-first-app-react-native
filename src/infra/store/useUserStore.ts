import { create } from 'zustand'
import type { Collaborator } from '@/core/types/collaboratorType'

type UserStore = {
  user: Collaborator | null
  setUser: (user: Collaborator) => void
  clearUser: () => void
}

export const useUserStore = create<UserStore>(set => ({
  user: null,
  setUser: user => set({ user }),
  clearUser: () => set({ user: null }),
}))
