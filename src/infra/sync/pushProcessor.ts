import type { RealmAdapter } from '../api/adapter/RealmAdapter'
import type { RestAdapter } from '../api/adapter/RestAdapter'

export class PushProcessor<T extends { id: string; updatedAt?: Date; synced: boolean }> {
  constructor(
    private restAdapter: RestAdapter,
    private realmAdapter: RealmAdapter,
    private endpoint: string
  ) {}

  public async process(): Promise<{ success: number; failures: number }> {
    const result = await this.realmAdapter.read<T[]>(this.endpoint)
    if (!result || result.length === 0) {
      console.log('[SYNC] Nenhum item encontrado')
      return { success: 0, failures: 0 }
    }

    const unsyncedItems = Array.isArray(result) ? (result as T[]).filter(item => item.synced === false) : []

    if (!unsyncedItems.length) {
      console.log('[SYNC] Nenhum item para syncronizar')
      return { success: 0, failures: 0 }
    }
    console.log(`[SYNC] Encontrados ${unsyncedItems.length} itens não sincronizados em ${this.endpoint}`)

    const results = await Promise.allSettled(unsyncedItems.map(item => this.syncItem(item)))

    const success = results.filter(r => r.status === 'fulfilled').length
    const failures = results.length - success

    return { success, failures }
  }

  private async syncItem(item: T): Promise<void> {
    try {
      await this.restAdapter.create(this.endpoint, item)

      await this.realmAdapter.update(this.endpoint, item.id, {
        synced: true,
        updatedAt: new Date(),
      })

      console.log(`[SYNC] Item ${item.id} sincronizado com sucesso`)
    } catch (error: any) {
      const errorMessage = error?.message || error?.toString() || ''
      if (errorMessage.includes('Data already exists, use update.')) {
        try {
          console.log(item)
          await this.restAdapter.update(this.endpoint, item.id, item)

          await this.realmAdapter.update(this.endpoint, item.id, {
            synced: true,
            updatedAt: new Date(),
          })
          console.log(`[SYNC] Item ${item.id} sincronizado com sucesso (PATCH)`)
          return
        } catch (patchError) {
          console.error(`[SYNC] Falha ao fazer PATCH em item ${item.id}:`, patchError)
          throw patchError
        }
      }
      console.error(`[SYNC] Falha ao sincronizar item ${item.id}:`, error)
      throw error
    }
  }
}
