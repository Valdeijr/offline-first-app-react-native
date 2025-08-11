import { useUserStore } from '@/infra/store/useUserStore'
import { router } from 'expo-router'
import { Alert } from 'react-native'

export class FilterUserMiddleware {
  private static instance: FilterUserMiddleware

  private constructor() {}

  public static getInstance() {
    if (!FilterUserMiddleware.instance) FilterUserMiddleware.instance = new FilterUserMiddleware()
    return FilterUserMiddleware.instance
  }

  public AppVerify() {
    const user = useUserStore.getState().user

    if (!user?.department) {
      Alert.alert('Erro', 'Departamento do usuário não encontrado.')
      return
    }

    switch (user.department) {
      case 'PCP':
        router.replace('/pages/projectPages/projectPcp')
        break

      case 'QUALITY_CONTROL':
        router.replace('/pages/projectPages/projectQc')
        break
      case 'DI':
        Alert.alert('Escolha uma rota válida.', 'Por favor, seleciona uma rota válida para continuar.', [
          { text: 'PCP', onPress: () => router.replace('/pages/projectPages/projectPcp') },
          { text: 'QC', onPress: () => router.replace('/pages/projectPages/projectQc') },
        ])
        break
    }
  }

  // private async handleQualityControlRole(role?: string): Promise<void> {
  //   if (!role) {
  //     Alert.alert('Erro', 'Nível de acesso não encontrado.')
  //     return
  //   }

  //   switch (role) {
  //     case 'ANALYST':
  //       router.push('/')
  //       return
  //     case 'COORDINATOR':
  //       router.push('/')
  //       return
  //     case 'MANAGER':
  //       router.push('/pages/dev/devTools')
  //       return
  //     default:
  //       Alert.alert('Acesso Negado', `Nível de acesso inválido: ${role}`)
  //       return
  //   }
  // }
}
