import ApiController from '@/infra/api/ApiController'
import { useAuthStore } from '@/infra/store/useAuthStore'
import { CollaboratorRepository } from '../database/repositories/CollaboratorRepository'
import { useUserStore } from '../store/useUserStore'
import { decodeToken } from './decodeToken'

export function useAuth() {
  const { userId, token, isAuthenticated, setToken, logout } = useAuthStore()

  async function login(codeMega: string, password: string) {
    const token = await ApiController.Login(codeMega, password)
    const decoded = decodeToken(token)
    if (decoded?.sub) {
      const collaborator = await CollaboratorRepository.getById(decoded.sub)
      console.log(collaborator)
      if (collaborator) useUserStore.getState().setUser(collaborator)
      setToken(token, decoded.sub)
    }
  }

  async function tryOfflineLogin(codeMega: string): Promise<boolean> {
    const token = useAuthStore.getState().lastAccess
    if (!token) return false
    const decoded = decodeToken(token)
    if (!decoded?.sub) return false
    const collaborator = await CollaboratorRepository.getById(decoded.sub)
    if (!collaborator) return false
    useUserStore.getState().setUser(collaborator)
    if (collaborator.codeMega === codeMega) {
      useAuthStore.getState().setToken(token, decoded.sub)
      return true
    }
    return false
  }

  return { userId, token, isAuthenticated, login, logout, tryOfflineLogin }
}
