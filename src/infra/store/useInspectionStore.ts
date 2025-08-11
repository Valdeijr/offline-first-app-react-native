import type { QRCodeData } from '@/core/types/qrCodeType'
import { create } from 'zustand'

interface InspectionState {
  qrData: QRCodeData | null
  projectId: string
  inspectionId: string
  columnId: string

  setProjectId: (projectId: string) => void
  setInspectionId: (inspectionId: string) => void
  setColumnId: (columnId: string) => void

  setQrData: (data: QRCodeData) => Promise<void>
  clearContext: () => void
}

export const useInspectionStore = create<InspectionState>((set, get) => ({
  qrData: null,
  projectId: '',
  inspectionId: '',
  columnId: '',

  setQrData: async data => set({ qrData: data }),
  setProjectId: projectId => set({ projectId }),
  setInspectionId: inspectionId => set({ inspectionId }),
  setColumnId: columnId => set({ columnId }),

  clearContext: () => {
    set({
      qrData: null,
      projectId: '',
      inspectionId: '',
      columnId: '',
    })
  },
}))
