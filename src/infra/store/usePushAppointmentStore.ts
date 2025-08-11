import { create } from 'zustand'

type State = {
  cameFromInspection: boolean
  setCameFromInspection: (value: boolean) => void
}

export const useStateStore = create<State>(set => ({
  cameFromInspection: false,
  setCameFromInspection: value => set({ cameFromInspection: value }),
}))
