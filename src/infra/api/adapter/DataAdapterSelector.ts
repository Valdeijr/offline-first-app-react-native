import ApiController from '@/infra/api/ApiController'
import { RealmAdapter } from '@/infra/api/adapter/RealmAdapter'
import { RestAdapter } from '@/infra/api/adapter/RestAdapter'
import type { iDataAdapter } from '@/infra/api/adapter/iDataAdapter'
import { useSyncStore } from '@/infra/store/useSyncStore'

export function getDataAdapter(): iDataAdapter {
  const status = useSyncStore.getState().status

  if (status === 'onlineApi') {
    const restAdapter = new RestAdapter(ApiController)
    return restAdapter
  }
  const realmAdapter = new RealmAdapter(ApiController)
  return realmAdapter
}
