import type { RealmAdapter } from '../api/adapter/RealmAdapter'

export class FetchProcessor<T extends { id: string; updatedAt?: Date }> {
  constructor(
    private realmAdapter: RealmAdapter,
    private endpoint: string
  ) {}

  public async process(items: T[]) {
    if (!items || items.length === 0) return
    /* Pega os item do realm */
    const existingItems = (await this.realmAdapter.read<T[]>(this.endpoint)) || []
    /* Faz o map dos item do realm */
    const existingItemsMap = new Map((existingItems as T[]).map(item => [item.id, item]))
    /* Processar os items do parametro */
    const operation = items.map(remoteItem => {
      const localItem = existingItemsMap.get(remoteItem.id)
      const completeItem = this.prepareItem(remoteItem)
      return !localItem
        ? this.realmAdapter.create(this.endpoint, completeItem)
        : this.shoudUpdate(localItem, completeItem)
          ? this.realmAdapter.update(this.endpoint, completeItem.id, (({ id, ...rest }) => rest)(completeItem) as T)
          : Promise.resolve()
    })
    await Promise.all(operation)
  }

  private shoudUpdate(localItem: T, remoteItem: T): boolean {
    const updateRemote = new Date(remoteItem.updatedAt || 0).getTime()
    const updateLocal = new Date(localItem.updatedAt || 0).getTime()
    return updateRemote > updateLocal
  }

  private prepareItem(remoteItem: Partial<T>): T & { synced: boolean } {
    const now = new Date()
    return {
      ...remoteItem,
      synced: true,
    } as T & { synced: boolean }
  }
}
