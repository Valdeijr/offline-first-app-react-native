import type { QRCodeData } from '@/core/types/qrCodeType'
import { useInspectionStore } from '@/infra/store/useInspectionStore'

export function useRealmCheck() {
  async function getContextRealm(qrDatas: QRCodeData) {
    const { qrData } = useInspectionStore.getState()
    // if (!qrData) return
    // const dvt = qrData.projectNumber.match(/^(DVT\d{6,})/)?.[1] || ''
    // let project = ''
    // project = await ProjectRepository.getByDvt(dvt)
    // const column = await ColumnRepository.getByOs(qrData.os)

    // const inspection = await InspectionRepository.getByColumnId(column?.id)
  }

  return {}
}
