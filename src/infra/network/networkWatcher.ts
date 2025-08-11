import { useSyncStore } from '@/infra/store/useSyncStore'
import { type NetInfoState, addEventListener } from '@react-native-community/netinfo'
import { PermissionsAndroid, Platform } from 'react-native'

const allowedSSIDs = ['DVT', 'DVT_PUB', "Constantino's"]

export class NetworkWatcher {
  private static instance: NetworkWatcher
  private unsubscribe?: () => void

  private constructor() {}

  public static getInstance(): NetworkWatcher {
    if (!NetworkWatcher.instance) {
      NetworkWatcher.instance = new NetworkWatcher()
    }
    return NetworkWatcher.instance
  }

  public async startWatching(): Promise<void> {
    if (this.unsubscribe) return

    if (Platform.OS === 'android') {
      const permission = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION)
      if (permission !== PermissionsAndroid.RESULTS.GRANTED) {
        console.warn('Permissão negada para acessar o SSID')
      }
    }
    this.unsubscribe = addEventListener(this.handleNetworkChange.bind(this))
  }

  private handleNetworkChange(state: NetInfoState) {
    const { setStatus } = useSyncStore.getState()
    const isWifi = state.type === 'wifi'

    if (isWifi && state.details?.ssid && allowedSSIDs.includes(state.details.ssid)) {
      setStatus('onlineApi')
    } else if (state.isConnected) {
      setStatus('onlineLocal')
    } else {
      setStatus('offline')
    }
  }

  public stopWatching() {
    this.unsubscribe?.()
    this.unsubscribe = undefined
  }
}
