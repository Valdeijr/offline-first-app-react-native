import { useAuthStore } from '@/infra/store/useAuthStore'
import { ApiError, NetworkError } from './errors/ApiErrors'

if (!process.env.EXPO_PUBLIC_API_URL) {
  throw new Error('EXPO_PUBLIC_API_URL is not defined in the environment variables')
}
const BASE_URL = process.env.EXPO_PUBLIC_API_URL

type Token = string

export class ApiController {
  private static instance: ApiController
  private token: Token | null = null

  private constructor() {}

  public static GetInstance(): ApiController {
    if (!ApiController.instance) ApiController.instance = new ApiController()
    return ApiController.instance
  }

  public async ApiRequest<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const token = useAuthStore.getState().token
    if (!token) throw new ApiError('Token não encontrado. Faça login.', 401)

    const headers = {
      ...options.headers,
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    }

    const url = `${BASE_URL}${endpoint}`

    try {
      const response = await fetch(url, { ...options, headers })

      if (response.status === 204) return null as T //TODO Verificar o erro de network da coluna
      // throw new ApiError('Resposta vazia (204 No Content).', 204)
      if (response.status === 404) throw new ApiError('Recurso não encontrado (404).', 404)

      const payload = await response.json()

      if (!response.ok) {
        const errorMessage = payload?.message || `Erro ${response.status}`
        throw new ApiError(errorMessage, response.status, payload)
      }

      return payload
    } catch (error) {
      if (error instanceof ApiError) throw error
      throw new NetworkError(`Erro de rede: ${error}`)
    }
  }

  public async Login(codeMega: string, password: string): Promise<string> {
    if (!codeMega && !password) throw new ApiError('Token não recebido do servidor.', 0)
    try {
      const payload = { email: 'login@drivetech.com.br', codeMega, password }

      const response = await fetch(`${BASE_URL}/sessions/password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        const errorPayload = await response.json()
        throw new ApiError(errorPayload?.message || `Erro ${response.status}`, response.status)
      }

      const data = await response.json()

      if (!data?.token) throw new ApiError('Token não recebido do servidor.', 400)

      return data.token
    } catch (error) {
      if (error instanceof ApiError) throw error
      throw new NetworkError(`Erro de rede: ${error}`)
    }
  }

  public async UploadMultipart<T>(endpoint: string, formData: FormData): Promise<T> {
    const token = useAuthStore.getState().token
    if (!token) throw new ApiError('Token não encontrado. Faça login.', 401)

    const url = `${BASE_URL}${endpoint}`

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      })

      if (response.status === 204) return null as T
      if (response.status === 404) throw new ApiError('Recurso não encontrado (404).', 404)

      const payload = await response.json()

      if (!response.ok) {
        const errorMessage = payload?.message || `Erro ${response.status}`
        throw new ApiError(errorMessage, response.status, payload)
      }

      return payload
    } catch (error) {
      if (error instanceof ApiError) throw error
      throw new NetworkError(`Erro de rede: ${error}`)
    }
  }
}

export default ApiController.GetInstance()
