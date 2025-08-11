import { AppState, type NativeEventSubscription } from 'react-native'
import { NetworkWatcher } from '../network/networkWatcher'
import { useSyncStore } from '../store/useSyncStore'
import { SyncService } from './syncService'

export class SyncController {
  private static instance: SyncController
  private isSyncing = false
  private syncService = new SyncService()
  private unsubscribeAppState: NativeEventSubscription | null = null
  private unsubscribeNetwork?: () => void
  private syncQueue: (() => Promise<void>)[] = []
  private lastSyncAttempt = 0
  private syncPromise: Promise<void> | null = null

  private constructor() {
    this.setupListeners()
  }

  public static getInstance(): SyncController {
    if (!SyncController.instance) {
      SyncController.instance = new SyncController()
    }
    return SyncController.instance
  }

  private setupListeners() {
    NetworkWatcher.getInstance().startWatching()

    this.unsubscribeNetwork = useSyncStore.subscribe(() => {
      const { status } = useSyncStore.getState()
      if (status === 'onlineApi' && !this.isSyncing) {
        this.startSync()
      }
    })

    this.unsubscribeAppState = AppState.addEventListener('change', nextAppState =>
      this.handleAppStateChange(nextAppState)
    )
  }

  private handleAppStateChange(nextAppState: string) {
    if (nextAppState === 'active') {
      this.startSync()
    }
  }

  public async startSync(force = false) {
    // if (this.syncPromise && !force) {
    //   console.log('[SYNC] Sincronização em countdown...')
    //   return this.syncPromise
    // }
    if (this.isSyncing && !force) {
      console.log('[SYNC] Sincronização já em andamento...')
      return
    }

    const { status } = useSyncStore.getState()
    if (status !== 'onlineApi') {
      console.log(`[SYNC] Sem conexão com a API (status: ${status})`)
      return
    }

    const now = Date.now()
    if (!force && now - this.lastSyncAttempt < 10000) {
      console.log('[SYNC] Muitas tentativas recentes - aguardando...')
      return
    }

    this.lastSyncAttempt = now
    this.isSyncing = true
    useSyncStore.getState().setSyncingTrue()

    // this.syncPromise = (async () => {
    try {
      console.log('[SYNC] Iniciando sincronização bidirecional...')

      await this.syncService.syncAll()

      console.log('[SYNC] Sincronização concluída com sucesso')
    } catch (err) {
      console.error('[SYNC] Erro durante sincronização:', err)
      if (this.shouldRetry(err)) {
        setTimeout(() => this.startSync(), 60000)
      }
    } finally {
      this.isSyncing = false
      useSyncStore.getState().setSyncingFalse()
      this.processQueue()
    }
    // })()
    // return this.syncPromise
  }

  private shouldRetry(error: unknown): boolean {
    // colocar tratamento posterior
    return true // Ou baseado no tipo de erro
  }

  public enqueueSync(task: () => Promise<void>): void {
    this.syncQueue.push(task)
    if (!this.isSyncing) {
      this.processQueue()
    }
  }

  private async processQueue(): Promise<void> {
    if (this.syncQueue.length === 0 || this.isSyncing) return

    const task = this.syncQueue.shift()
    if (task) {
      await task()
      this.processQueue()
    }
  }

  public cleanup() {
    NetworkWatcher.getInstance().stopWatching()
    this.unsubscribeNetwork?.()
    this.unsubscribeAppState?.remove()
    this.unsubscribeAppState = null
  }
}
