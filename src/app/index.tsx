import { ErrorMiddleware } from '@/infra/api/middleware/ErrorMiddleware'
import { useAuth } from '@/infra/auth/useAuth'
import { ButtonGreen } from '@/ui/components/buttons/buttonGreen'
import { LoginInput } from '@/ui/components/inputs/loginInput'
import { color } from '@/ui/themes/colors'
import { fonts } from '@/ui/themes/fonts'
import { geometries } from '@/ui/themes/geometries'
import { router } from 'expo-router'
import Lock from 'lucide-react-native/dist/esm/icons/lock'
import User from 'lucide-react-native/dist/esm/icons/user'
import { useState } from 'react'
import { Alert, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'

export default function Index() {
  const [codeMega, setCodeMega] = useState('')
  const [passwd, setPasswd] = useState('')
  const { login } = useAuth()

  const handleLogin = async () => {
    //TODO adaptar para usar o offline (network watcher)
    try {
      // const success = await tryOfflineLogin(codeMega)
      // if (success || isAuthenticated) {
      //   router.replace('/pages/userPages/lobby')
      //   return
      // }
      await login(codeMega, passwd)
      router.replace('/pages/userPages/lobby')
    } catch (error) {
      Alert.alert('Erro ao fazer login. Verifique suas credenciais.')
      ErrorMiddleware.handle(error)
    }
  }

  return (
    <View style={styles.container}>
      <Image source={require('@/assets/images/logo.png')} style={styles.logo} />
      <LoginInput placeholder="LOGIN" placeholderTextColor={color.icon} onChangeText={setCodeMega}>
        <User size={20} color={color.icon} />
      </LoginInput>
      <LoginInput placeholder="SENHA" placeholderTextColor={color.icon} onChangeText={setPasswd} secureTextEntry>
        <Lock size={20} color={color.icon} />
      </LoginInput>
      <View style={styles.buttonContainer}>
        <ButtonGreen onPress={handleLogin} title="ENTRAR" width={geometries.widths[80]} />
        <TouchableOpacity onPress={() => {}}>
          <Text style={styles.link}>Esqueceu a senha?</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: color.background,
    padding: geometries.spacing.small,
    paddingTop: 0,
    marginTop: -geometries.spacing.compact,
  },
  logo: {
    alignSelf: 'center',
    width: geometries.widths[80],
    height: geometries.widths[40],
    marginBottom: geometries.heights[5],
    resizeMode: 'contain',
  },
  buttonContainer: {
    alignSelf: 'center',
    alignItems: 'center',
    paddingTop: geometries.spacing.immense,
    width: geometries.widths[80],
  },
  link: {
    color: 'white',
    alignSelf: 'center',
    padding: geometries.spacing.regular,
    fontFamily: fonts.style.regular,
  },
})
