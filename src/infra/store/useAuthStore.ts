import { MMKV } from '@/infra/storage/mmkv'
import { create } from 'zustand'

type AuthStore = {
  token: string | null
  lastAccess: string | null
  isAuthenticated: boolean
  userId: string | null
  setToken: (token: string, userId: string) => void
  logout: () => void
  hydrate: () => Promise<void>
}

const TOKEN_KEY = 'token'

export const useAuthStore = create<AuthStore>(set => ({
  token: null,
  lastAccess: null,
  userId: null,
  isAuthenticated: false,

  setToken: (token: string, userId: string) => {
    MMKV.setString(TOKEN_KEY, token)
    set({ token, userId, isAuthenticated: true })
  },

  logout: async () => {
    const previousToken = MMKV.getString(TOKEN_KEY)
    if (previousToken) MMKV.setString('lastAccess', previousToken)
    MMKV.removeItem(TOKEN_KEY)
    set({
      token: null,
      userId: null,
      isAuthenticated: false,
      lastAccess: previousToken || null,
    })
  },

  hydrate: async () => {
    const token = MMKV.getString(TOKEN_KEY)
    const lastAccess = MMKV.getString('lastAccess')
    set({
      token,
      lastAccess,
      isAuthenticated: !!token,
    })
  },
}))
