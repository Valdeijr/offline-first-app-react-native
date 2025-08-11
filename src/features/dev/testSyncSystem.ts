import { SyncService } from '@/infra/sync/syncService'

export const TestSyncSystem = () => {
  const syncer = new SyncService()
  syncer.syncAll()
}
