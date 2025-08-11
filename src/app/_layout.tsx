import { useFonts } from 'expo-font'
import { SplashScreen, Stack } from 'expo-router'
import { useCallback, useEffect } from 'react'
import 'react-native-reanimated'
import 'react-native-get-random-values'
import { NetworkWatcher } from '@/infra/network/networkWatcher'
import { color } from '@/ui/themes/colors'
import { Ubuntu_300Light, Ubuntu_400Regular, Ubuntu_500Medium, Ubuntu_700Bold } from '@expo-google-fonts/ubuntu'
import { View } from 'react-native'

export { ErrorBoundary } from 'expo-router'

export const unstable_settings = {
  initialRouteName: 'index',
}

export default function RootLayout() {
  const [fontsLoaded, error] = useFonts({
    Ubuntu_300Light,
    Ubuntu_400Regular,
    Ubuntu_500Medium,
    Ubuntu_700Bold,
  })
  useEffect(() => {
    SplashScreen.preventAutoHideAsync()
    NetworkWatcher.getInstance().startWatching()
  }, [])

  useEffect(() => {
    if (error) throw error
  }, [error])

  const onLayoutRootView = useCallback(async () => {
    if (fontsLoaded) {
      await SplashScreen.hideAsync()
    }
  }, [fontsLoaded])

  if (!fontsLoaded) return null

  return (
    <View onLayout={onLayoutRootView} style={{ flex: 1 }}>
      <RootLayoutNav />
    </View>
  )
}

function RootLayoutNav() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'fade',
        statusBarStyle: 'light',
        statusBarBackgroundColor: color.green.main,
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="pages/userPages/lobby" />
      <Stack.Screen name="pages/userPages/notificationScreen" />
      <Stack.Screen name="pages/projectPages/projectPcp" />
      <Stack.Screen name="pages/inspectionPages/inspection" />
      <Stack.Screen name="pages/projectPages/projectQc" />
      <Stack.Screen name="pages/inspectionPages/pendencyReInspection" />
      {/* <Stack.Screen name="pages/dev/devTools" options={{ headerShown: true }} /> */}
    </Stack>
  )
}
