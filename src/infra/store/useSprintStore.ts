import type { Step, StepStatus } from '@/core/types/stepType'
import { create } from 'zustand'

interface SprintStore {
  current: { type: string; steps: Step[] } | null
  setCurrent: (current: SprintStore['current']) => void
  create: (type: string, steps: Step[]) => void
  updateStep: (id: string, status: StepStatus) => void
}

export const useSprintStore = create<SprintStore>()(set => ({
  current: null,
  setCurrent: current => set({ current }),
  create: (type, steps) => set({ current: { type, steps } }),
  updateStep: (id, status) =>
    set(state => ({
      current: {
        ...state.current!,
        steps: state.current!.steps.map(s => (s.id === id ? { ...s, status } : s)),
      },
    })),
}))
